---
title: 린데만–바이어슈트라스 정리
summary: 서로 다른 대수적 수를 지수로 하고 0 이 아닌 대수적 수를 계수로 하는 지수함수의 값의 합은 0 이 아니다. 계수와 지수를 갈루아 군으로 함께 옮긴 합들을 곱해 대칭을 만들고, 에르미트 합에서 나온 정수의 크기를 두 가지로 어림해 이 정리를 증명한다.
concepts:
  - galois-field-for-algebraic-numbers
  - conjugate-product-of-exponential-sums
  - integer-from-hermite-sums
  - conjugation-invariant-exponential-sums
  - lindemann-weierstrass-theorem
  - forms-of-lindemann-weierstrass
---

이 단원은 둘째 단원의 [[field-of-algebraic-numbers|대수적 수 전체의 체]]와 [[lexicographic-order-on-complex-numbers|복소수의 사전식 순서]], 넷째 단원의 [[hermite-sum|에르미트 합]]과 그 어림, 여섯째 단원의 [[product-of-finite-sums|유한 합들의 곱의 전개]]를 배웠다고 가정합니다. 다항식환과 체 강의의 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]와 [[order-of-galois-group|분해체의 갈루아 군의 위수]]도 씁니다.

$e$가 초월수라는 것은 $1, e, e^2, \dots$ 사이에, 모두 $0$은 아닌 정수를 계수로 하는 관계가 없다는 것이었습니다. 이 단원은 지수와 계수를 모두 대수적 수로 넓힙니다. 넓히는 데 가장 큰 어려움은 정수를 잃는다는 것입니다. 에르미트 합을 결합한 수가 정수가 아니라 대수적 정수일 뿐이면, $0$이 아니라고 해서 절댓값이 $1$ 이상이라고 할 수 없습니다.

잃은 정수는 대칭으로 되찾습니다. [[galois-field-for-algebraic-numbers|유한 개의 대수적 수를 품는 분해체]]는 주어진 수와 그 켤레를 모두 담는 체를 하나 마련합니다. 이 체에서는 대수적 정수가 모든 자기동형으로 고정되기만 하면 정수입니다. 값을 계산하지 않고 대칭만으로 정수임을 알아내는 방법이므로, (2)의 (iii)에서 (4)로 가는 길을 눈여겨보세요.

대칭은 두 번 만듭니다. [[conjugate-product-of-exponential-sums|지수함수의 값의 합의 켤레들의 곱]]은 아무 대칭이 없는 관계에서 시작해, 계수와 지수가 갈루아 군과 함께 움직이는 관계를 만듭니다. 이 단계에서 확인해야 할 것은 곱을 풀었을 때 항이 모두 지워지지는 않는다는 것이고, 사전식 순서가 그 일을 합니다. [[integer-from-hermite-sums|에르미트 합들의 곱에서 나오는 정수]]는 점마다 다항식을 따로 두고, 그 결합들을 모두 곱해 정수를 만듭니다.

그다음은 $e$의 초월성을 증명한 방법과 같습니다. [[conjugation-invariant-exponential-sums|갈루아 군과 함께 움직이는 계수의 지수합]]은 같은 소수 $p$에서 이 곱을 위와 아래로 어림해 모순을 얻습니다. 세 보조정리를 이으면 [[lindemann-weierstrass-theorem|린데만–바이어슈트라스 정리]]가 몇 줄로 나옵니다. 긴 증명이지만 해석이 쓰이는 곳은 지수함수의 어림 하나와 계승의 어림 하나뿐이고, 나머지는 유한군과 유한 합의 계산입니다.

마지막 항목 [[forms-of-lindemann-weierstrass|린데만–바이어슈트라스 정리의 다른 꼴]]은 같은 정리를 일차독립의 말과 초월수의 말로 옮깁니다. 지수에 $0$이 있어도 되는 꼴과 안 되는 꼴이 섞여 있으니, 어느 진술에 어느 가정이 붙는지 견주어 보세요.
