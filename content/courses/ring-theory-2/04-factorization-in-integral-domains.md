---
title: 정역의 인수분해
summary: 가환환의 유한 곱의 재배열, 정역의 원소를 기약원들의 곱으로 쓰는 기약원 분해와 두 분해가 본질적으로 같다는 것, 유일 인수분해 정역과 그 원소의 길이, 기약원이 모두 소원이면 분해가 유일하다는 판정과 ℤ 가 유일 인수분해 정역이라는 것, 소원이 아닌 기약원의 예, 주 아이디얼 정역의 분해의 유일성과 아이디얼의 오름차순 열, 최대공약원을 다룬다.
concepts:
  - rearranging-finite-products-in-a-commutative-ring
  - factorization-into-irreducibles
  - unique-factorization-domain
  - uniqueness-when-irreducibles-are-prime
  - irreducible-not-prime-example
  - factorization-in-principal-ideal-domains
  - greatest-common-divisor-in-a-pid
---

정수의 소인수분해는 두 사실로 이루어집니다. $2$ 이상인 정수는 소수들의 곱으로 쓰이고, 그 쓰는 방법은 순서를 빼면 하나뿐입니다. 이 단원은 이 두 사실을 정역으로 옮깁니다. 소수 자리에는 다항식환과 체 강의의 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]에서 정한 기약원이 들어갑니다. 이 단원은 이 강의의 앞 단원들을 쓰지 않으므로 다항식환과 체 강의를 마친 독자는 여기서 바로 시작해도 됩니다.

"순서를 빼면"을 말하려면 곱의 인수의 순서를 바꿔도 곱이 같다는 것이 먼저 있어야 합니다. [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]은 단위원을 갖는 가환환에서 열의 항을 전단사로 다시 늘어놓아도 곱이 같다는 것과, 열에서 항 하나를 빼고 그 항을 맨 뒤로 보내는 식을 증명합니다. 뒤 항목들은 분해의 두 항을 짝지을 때 이 "항 하나를 뺀 열"을 씁니다.

[[factorization-into-irreducibles|기약원 분해]]는 원소를 기약원들의 곱으로 쓴 열이고, 두 분해가 **본질적으로 같다**는 것은 항을 다시 늘어놓고 가역원 배를 무시하면 같다는 것입니다. $\mathbb{Z}$에서 $6 = 2 \cdot 3 = (-3) \cdot (-2)$의 두 분해가 그런 예입니다. [[unique-factorization-domain|유일 인수분해 정역]]은 $0$이 아니고 가역원이 아닌 모든 원소가 분해를 갖고 그 분해가 본질적으로 하나뿐인 정역이며, 그런 정역에서는 원소마다 분해의 길이가 하나로 정해집니다.

분해가 하나뿐인지를 원소마다 확인하기는 어렵습니다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]는 분해가 있다는 전제 아래 "분해가 하나뿐이다"가 "기약원은 모두 소원이다"와 같다는 판정을 증명하고, 이것으로 $\mathbb{Z}$가 유일 인수분해 정역임을 보입니다. 정수의 경우 증명의 핵심은 유클리드 보조정리이고, 소원은 바로 그 성질을 갖는 원소입니다.

판정이 쓸모 있으려면 소원이 아닌 기약원이 실제로 있어야 합니다. [[irreducible-not-prime-example|소원이 아닌 기약원]]은 체 위의 다항식 가운데 일차 계수가 $0$인 것들의 환에서 $X^6 = X^2 X^2 X^2 = X^3 X^3$을 들어, 길이가 다른 두 분해가 있고 기약원 $X^2$이 소원이 아님을 보입니다.

주 아이디얼 정역에서는 기약원이 모두 소원이므로, [[factorization-in-principal-ideal-domains|주 아이디얼 정역의 인수분해]]는 분해가 있으면 그것이 하나뿐이라는 것과, 미리 주어진 아이디얼의 오름차순 열이 어느 번호부터 멈춘다는 것을 증명합니다. 분해가 늘 있다는 것은 증명하지 않으며, 그 까닭을 이 항목의 설명 글에 적었습니다. 마지막으로 [[greatest-common-divisor-in-a-pid|주 아이디얼 정역의 최대공약원]]은 정수의 최대공약수를 나누어떨어짐만으로 다시 정의하고, 주 아이디얼 정역에서 그것이 늘 있으며 $ax + by$ 꼴로 쓰인다는 것을 보입니다.
