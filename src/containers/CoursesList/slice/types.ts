export interface CoursesListState {
  error: any;
  loading: boolean;
  courses: Array<any>;
  coursesListError: any;
  coursesListLoading: boolean;
  coursesList: Array<any>;
  coursesModuleError: any;
  coursesModuleLoading: boolean;
  coursesModule: Array<any>;
  staffCoursesModulesLoading: boolean;
  staffCoursesModulesError: any;
  staffCoursesModules: Array<any>;

  selectedCourseCategory: Array<ICourseCategory>;
}

export type ICourseCategory = {
  id: string;
  title: string;
  price: number;
};
