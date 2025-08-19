export default function InputLabel({value, className='', children, requiredStar=false, ...props}) {
    return (
        <label
            {...props}
            className={
                `block text-sm font-medium text-gray-700 ` +
                className
            }
        >
            {value ? value : children} { requiredStar==true && <span style={{'color':'red'}}>*</span> }
        </label>
    );
}
