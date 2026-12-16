---
title: 아이디얼 류군
summary: 이차 수체의 정수환의 {0} 이 아닌 아이디얼을 "0 이 아닌 원소를 곱해 같아진다"는 관계 αI = βJ 로 나눠 아이디얼 류군 Cl_d 를 만든다. Cl_d 는 아벨군이고 [I] 의 역원은 켤레 아이디얼의 류이며, 원소가 하나뿐인 것은 정확히 정수환이 주 아이디얼 정역일 때이다. 몫환의 원소의 개수에 비둘기집 원리를 써서 모든 아이디얼 류에 노름이 상수 B_d 이하인 아이디얼이 있음을 보인다.
concepts:
  - ideal-class-relation
  - ideal-class-group
  - class-group-bound
---

이 단원은 1단원부터 5단원까지, 특히 4단원의 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]과 [[conjugate-ideal|켤레 아이디얼]], 5단원의 [[product-with-conjugate-ideal|켤레 아이디얼과의 곱]], [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]], [[multiplicativity-of-ideal-norm|아이디얼의 노름의 곱셈성]]을 먼저 읽는다고 가정합니다. 수학의 언어의 [[pigeonhole-principle|비둘기집 원리]], 추상대수의 [[operation-on-equivalence-classes|동치류 위의 연산]]과 [[group|군]], 정수론 3 의 [[floor-function|바닥 함수]]도 인용합니다.

5단원에서 본 것처럼 $\mathcal{O}_d$의 $\{0\}$이 아닌 아이디얼은 $\{0\}$이 아닌 소 아이디얼의 곱으로 항의 순서만 빼면 하나뿐인 꼴로 쓰입니다. 그러나 아이디얼끼리는 나눌 수 없습니다. $\{0\}$도 $\mathcal{O}_d$도 아닌 아이디얼 $I$에는 $IJ = \mathcal{O}_d$인 아이디얼 $J$가 없습니다. 노름의 곱이 $1$이 되어야 하는데 $I$의 노름은 $1$보다 크기 때문입니다. 대신 켤레 아이디얼과의 곱 $I\,\sigma_d(I)$는 자연수로 생성한 주 아이디얼이므로, 주 아이디얼을 "$1$과 같은 것"으로 보면 $\sigma_d(I)$가 $I$의 짝이 됩니다.

[[ideal-class-relation|아이디얼의 동치]]는 이 생각을 관계로 적습니다. $\{0\}$이 아닌 두 아이디얼 $I$, $J$가 $0$이 아닌 $\alpha$, $\beta$로 $\alpha I = \beta J$가 되면 $I \sim J$라 합니다. 분수 $\frac{\alpha}{\beta}$를 곱하는 대신 분모를 양쪽에 곱한 꼴이어서 분수 아이디얼이 필요하지 않습니다. $\sim$는 동치관계이고, $\mathcal{O}_d$와 동치인 것은 정확히 주 아이디얼이며, 아이디얼의 곱과 호환됩니다. 동치인 두 아이디얼의 노름은 다를 수 있습니다. $d = -5$에서 노름이 $2$인 $P$와 노름이 $3$인 $Q$가 $(1 + \sqrt{-5})P = \iota(2)Q$로 동치입니다.

[[ideal-class-group|아이디얼 류군]]은 동치류 전체의 집합 $\operatorname{Cl}_d$에 $[I][J] = [IJ]$로 곱을 줍니다. 결합법칙, 교환법칙, 항등원 $[\mathcal{O}_d]$는 아이디얼의 곱에서 내려오고, 역원 $[\sigma_d(I)]$는 켤레 아이디얼과의 곱으로 직접 보입니다. 그래서 $\operatorname{Cl}_d$는 아벨군이고, $[I]$가 항등원인 것은 정확히 $I$가 주 아이디얼일 때입니다. 특히 $\operatorname{Cl}_d$의 원소가 하나뿐인 것은 정확히 $\mathcal{O}_d$가 주 아이디얼 정역일 때입니다. 두 아이디얼이 같은 류에 드는지는 $I\,\sigma_d(J)$가 주 아이디얼인지로 판정합니다. 역원이 $[\sigma_d(I)]$라고 해서 $[\sigma_d(I)] = [I]$인 것은 아닙니다. $d = -23$에서 노름이 $2$인 아이디얼은 그 켤레 아이디얼과 다른 류에 듭니다.

[[class-group-bound|아이디얼 류의 비둘기집 어림]]은 아이디얼 $I$에 노름이 작은 원소가 있음을 보입니다. 몫환 $\mathcal{O}_d/I$는 원소가 $[\mathcal{O}_d : I]$개이므로, 좌표가 작은 원소를 그보다 많이 늘어놓으면 두 원소가 같은 잉여류에 들고 그 차가 $I$의 작은 원소입니다. 상자의 가로세로 비를 노름의 식에 맞춰 고르면 $|\operatorname{Nm}_d(\alpha)| \le B_d \cdot [\mathcal{O}_d : I]$를 얻습니다. $B_d$는 $d < 0$이면 $d \equiv 2, 3$일 때 $2\sqrt{-d}$, $d \equiv 1$일 때 $1 + \sqrt{1 - d}$이고, $d > 0$이면 노름이 두 제곱의 차라서 더 작은 $\sqrt{d}$입니다. 이것을 $\sigma_d(I)$에 쓰고 "품으면 나눈다"로 몫을 취하면, 모든 아이디얼 류에 노름이 $B_d$ 이하인 아이디얼이 있습니다.
