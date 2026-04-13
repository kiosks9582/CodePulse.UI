import { Component, effect, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddCategoryRequest } from '../models/category.model';
import { CategoryService } from '../services/category-service';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
  /**
   *
   */
  constructor() {
    effect(() => {
      if (this.categoryService.addCategoryStatus() === 'success') {
        // this.addCategoryFormGroup.reset();
        console.log("Success Adding Category. Redirecting to Category List Page.")
        //redirect back to category list page
      }
      if (this.categoryService.addCategoryStatus() === 'error') {
        console.log("Add Category Failed. Please try again.")
      }
    }
    );
    
  }
  private categoryService = inject(CategoryService);
  // 1) Import ReactiveFormsModule
  // 2) FormGroups ->FormControls

  addCategoryFormGroup = new FormGroup({
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(100)]
    }),
    urlHandle: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(200)]
    }),
  });

  get nameFormControl() {
    return this.addCategoryFormGroup.controls.name;
  }

  get urlHandleFormControl() {
    return this.addCategoryFormGroup.controls.urlHandle;
  }


  onSubmit(): void {
    // console.log(this.addCategoryFormGroup.getRawValue());
    const addCategoryFormValue = this.addCategoryFormGroup.getRawValue();
    const addCategoryRequestDto: AddCategoryRequest = {
      name: addCategoryFormValue.name,
      urlHandle: addCategoryFormValue.urlHandle,
    };

    this.categoryService.addCategory(addCategoryRequestDto);
    //Check the status of add category operation and reset the form if successful
    
  }
}

