LIFECYCLE HOOKS

ngOnChanges()

Definition: Invoked when an input property changes.
Working: Runs when data-bound input properties change, useful for responding to input changes.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements OnChanges {
  @Input() data: string;
  ngOnChanges(changes: SimpleChanges) {
    console.log('Input changed:', changes);
  }
}
ngOnInit()

Definition: Called once after the component's first ngOnChanges.
Working: Used for initialization logic that relies on input bindings being set.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements OnInit {
  ngOnInit() {
    console.log('Component initialized');
  }
}
ngDoCheck()

Definition: Invoked during every change detection run.
Working: Useful for detecting changes that Angular wouldn't detect automatically.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements DoCheck {
  ngDoCheck() {
    console.log('Change detection triggered');
  }
}
ngAfterContentInit()

Definition: Called after Angular projects external content into the component.
Working: Executes once after content is initialized.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements AfterContentInit {
  ngAfterContentInit() {
    console.log('Content projected');
  }
}
ngAfterContentChecked()

Definition: Runs after the projected content has been checked.
Working: Runs after each check of content.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements AfterContentChecked {
  ngAfterContentChecked() {
    console.log('Content checked');
  }
}
ngAfterViewInit()

Definition: Called after the component’s view has been fully initialized.
Working: Used for initializing view-dependent logic.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements AfterViewInit {
  ngAfterViewInit() {
    console.log('View initialized');
  }
}
ngAfterViewChecked()

Definition: Called after every check of the component's view.
Working: Executes after the view is checked, for handling changes that need final adjustments.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements AfterViewChecked {
  ngAfterViewChecked() {
    console.log('View checked');
  }
}
ngOnDestroy()

Definition: Called just before the component is destroyed.
Working: Used for cleanup, like unsubscribing from observables.
Code:
typescript
Copy code
@Component({...})
export class ExampleComponent implements OnDestroy {
  ngOnDestroy() {
    console.log('Component destroyed');
  }
}
These hooks allow Angular to manage the lifecycle of a component by detecting changes, handling initialization, and performing cleanup.