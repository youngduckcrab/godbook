---
title: 측도의 구성
summary: 두 측도의 곱을 만들고 반복적분의 순서를 바꾼다. 집합대수 위의 확률을 σ-대수로 확장하는 정리를 선택함수가 쓰이는 자리를 드러내어 증명하고, 길이를 주는 측도가 있다는 조건 (L) 아래 분포가 주어진 독립인 확률변수열을 만든다.
concepts:
  - product-measure
  - tonelli-fubini-theorem
  - independence-and-product-measures
  - caratheodory-measurable-sets
  - measure-extension-theorem
  - coin-tosses-and-uniform-measure
  - independent-sequences-with-given-laws
---

앞 단원들에서는 확률공간이 주어져 있다고 하고 그 위에서 일했습니다. 독립인 확률변수의 무한열이 있으면 이러이러하다고 말하면서, 그런 열이 정말 있는지는 묻지 않았습니다. 이 단원에서는 확률공간을 만듭니다.

두 개를 묶는 일부터 합니다. 직사각형에서 값이 두 측도의 곱이 되는 [[product-measure|곱측도]]는 자른 면의 측도를 적분해 얻고, 그런 측도는 하나뿐입니다. 곱측도에 대한 적분은 한 변수씩 차례로 할 수 있고 순서를 바꾸어도 됩니다. 이것이 [[tonelli-fubini-theorem|토넬리 정리와 푸비니 정리]]입니다. 이 말을 확률로 옮기면 [[independence-and-product-measures|독립은 묶은 분포가 곱측도인 것]]이 됩니다. 덕분에 독립인 쪽을 먼저 적분하고 나머지를 나중에 대입할 수 있고, 분포가 주어진 유한 개의 독립인 확률변수도 얻습니다.

무한히 많은 것을 묶으려면 다른 도구가 필요합니다. [[caratheodory-measurable-sets|외측도와 카라테오도리 가측집합]]은 모든 부분집합을 어림으로 잰 다음, 깔끔하게 갈라지는 집합만 모아 측도를 얻는 방법입니다. 이것을 집합대수 위의 확률에 쓴 것이 [[measure-extension-theorem|확장 정리]]입니다. 확장이 둘일 수 없다는 것은 아무 가정 없이 나옵니다. 확장이 있다는 쪽에서는 집합마다 덮개를 하나씩 고르는 걸음이 있어서, 그 걸음을 선택함수가 있다는 가정으로 드러냅니다. 단위구간의 보렐 집합에 길이를 주는 측도가 있다는 조건을 (L)이라 부르고, $\mathbb{R}$을 정렬할 수 있으면 (L)이 성립한다는 것을 증명합니다.

(L)은 낯선 가정처럼 보이지만 확률의 말로는 아주 친숙한 것입니다. [[coin-tosses-and-uniform-measure|공정한 동전을 무한히 던지는 확률공간]]이 있다는 것과 같은 말이기 때문입니다. 이것 하나만 있으면 나머지는 식으로 만들어집니다. 동전의 열을 무한히 많은 묶음으로 나누고 분포함수를 거꾸로 읽으면 [[independent-sequences-with-given-laws|주어진 분포를 갖는 독립인 확률변수열]]이 나옵니다. 같은 방법으로 분포함수의 수렴을 거의 확실한 수렴으로 바꿀 수도 있습니다.
