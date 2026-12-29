---
title: q-이항계수
title_en: q-binomial coefficients
summary: 직사각형 상자에 드는 분할을 크기로 센 다항식을 q-이항계수로 정의하고, 파스칼 등식, 곱셈 공식, 이항정리, 반데르몽드 등식의 q-판을 증명한다. 같은 다항식이 단어의 역전과 부분집합의 합을 세고, 유한체의 원소의 개수를 넣으면 부분공간의 개수가 된다는 것을 보인다. q-이항계수의 교대합과 모든 부분공간의 개수를 구하고, 상자를 키울 때의 계수별 극한을 계산한다.
concepts:
  - q-binomial-coefficient
  - q-pascal-identities
  - q-binomial-product-formula
  - q-binomials-and-inversions
  - number-of-subspaces-over-finite-field
  - q-binomial-theorem
  - q-vandermonde-identity
  - gauss-alternating-q-binomial-sum
  - limits-of-q-binomial-coefficients
---

세로 두 칸, 가로 두 칸인 상자에 드는 영 그림은 여섯 개입니다. $4$개에서 $2$개를 고르는 방법의 수와 같습니다. 이 여섯 그림을 개수로만 세지 않고 칸의 수에 따라 나누어 세면 $1 + q + 2q^2 + q^3 + q^4$이라는 다항식이 남습니다. $q$에 $1$을 넣으면 $6$으로 돌아갑니다. 이 단원은 이런 다항식, 곧 q-이항계수를 다룹니다.

처음 세 항목은 정의와 계산의 기본입니다. [[q-binomial-coefficient]]에서 상자에 드는 분할로 다항식을 정의하고, 아무 가환환의 원소를 넣은 값도 함께 정합니다. [[q-pascal-identities]]은 그림의 첫 열이나 첫 행을 떼어 이항계수의 파스칼 등식에 $q$의 거듭제곱을 붙인 두 식을 얻습니다. [[q-binomial-product-formula]]은 계승의 몫으로 쓰는 공식에 해당하는 등식입니다. 나눗셈을 할 수 없는 환에서도 쓰도록 분모를 곱한 꼴로 적습니다.

다음 두 항목은 같은 다항식이 다른 곳에서도 나타난다는 것을 보입니다. [[q-binomials-and-inversions]]에서는 상자 안의 그림을 격자 경로로, 다시 두 글자로 된 단어로 바꾸어 읽습니다. 칸의 수는 역전의 수가 되고, 부분집합의 원소의 합과도 이어집니다. [[number-of-subspaces-over-finite-field]]에서는 $q$에 유한체의 원소의 개수를 넣습니다. 그러면 $n$차원 벡터공간의 $k$차원 부분공간의 개수가 나옵니다. 원소가 $k$개인 부분집합과 $k$차원 부분공간이 한 다항식의 두 값으로 세어집니다.

그다음 세 항목은 q-이항계수의 합에 관한 등식입니다. [[q-binomial-theorem]]는 $(1 + x)(1 + xq) \cdots (1 + xq^{n-1})$을 펼친 것이고, 그 역원을 펼친 식도 함께 둡니다. 이 정리의 곱을 둘로 나누어 계수를 견주면 [[q-vandermonde-identity]]이 되고, 그 특별한 경우가 제곱의 합입니다. [[gauss-alternating-q-binomial-sum]]는 $q$의 거듭제곱을 붙이지 않은 합을 다룹니다. 점화식 하나에서 가우스의 교대합과 부분공간 전체의 개수가 함께 나옵니다.

마지막 항목 [[limits-of-q-binomial-coefficients]]은 상자를 키울 때를 봅니다. 상자의 한 변이나 두 변이 길어지면 낮은 차수의 계수부터 차례로 굳어져, q-이항계수는 길이가 제한된 분할의 생성함수나 모든 분할의 생성함수로 갑니다. 유한한 등식에서 무한곱의 등식을 얻을 때 쓰는 사실입니다.

정리를 읽을 때 $q$가 무엇인지 늘 확인하는 것이 좋습니다. 다항식의 부정원일 때가 있고, 환의 원소 $Q$일 때가 있고, 형식적 멱급수환의 부정원일 때가 있습니다. $\mathbb{Z}[q]$에서 증명한 등식은 어떤 가환환의 원소를 넣어도 성립하지만, 양쪽에 곱해진 $1 - q^k$을 지우는 일은 그것이 $0$이 되지 않는 곳에서만 할 수 있습니다.
