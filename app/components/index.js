import React from 'react';
import loadable from '../utils/loadable';
import Loading from './Loading';

// Loading - No need to lazy load this component
export { default as Loading } from './Loading';
export { default as PageHeader } from './custom-pages/PageHeader';
export { default as Breadcrumb } from './custom-pages/Breadcrumb';
export { default as Container } from './custom-pages/Container';
// Custom Button component
export { default as Button } from './custom-button/Button';
export { default as TableContainer } from './custom-pages/TableContainer';

export {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from './custom-table/table';
// Custom Scrollbar component
export { default as ScrollContainer } from './custom-scrollbar/ScrollContainer';
// Custom Input Field component
export { default as InputTextField } from './custom-input-field/InputTextField';
// Custom Checkbox Field component
export { default as CheckboxField } from './custom-checkbox-field/CheckboxField';
// Custom File Upload component
export { default as FileUploadButton } from './custom-fileuplode/FileUploadButton';
export { default as TextAreaField } from './custom-forms/TextAreaField';

export { default as SelectField } from './custom-forms/SelectField';
// Custom Checkbox Field component

export const Welcome = loadable(() => import('./Welcome'), {
  fallback: <Loading />,
});
