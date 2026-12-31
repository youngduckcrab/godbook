---
title: 열대 대수학의 기본정리
title_en: Fundamental Theorem of Tropical Algebra
aliases: [열대 다항식의 인수분해, fundamental theorem of tropical algebra, tropical factorization]
kind: theorem
field: algebraic-geometry
msc: ["14T10", "12D10"]
level: undergrad
summary: 가장 큰 지수가 n이고 가장 작은 지수가 m인 한 변수 열대 다항식은 함수로서 n−m개의 열대 일차식의 곱으로 한 가지로 쓰인다. 그 일차식의 근이 열대 근을 중복도만큼 되풀이한 것이다.
requires: [tropical-semiring, tropical-polynomial-in-one-variable, continuous-function, upper-bound-and-supremum, least-upper-bound-property, order-properties-of-reals, finite-sum-of-reals, mathematical-induction]
proof: full
sources:
  - ref: grigg-manwaring-tropical-algebra
    loc: "4 절, Fundamental Theorem 과 식 (4), p.6–7, Definition 4.1 과 Theorem 4.2, p.7–8"
    checked: original
    note: "출처는 계수와 변수를 유리수로 두고 순서가 있는 체로 넓힐 수 있다고 적는다. 증명은 최소 계수를 써서 이웃한 계수의 차를 근으로 하는 곱을 만들고 원래 다항식과 견주는 것이다. 반례 '계수까지 같지는 않은 인수분해'는 1 절(p.2)의 x² ⊕ 4x ⊕ 6 과 (x ⊕ 3)² 의 예와 같은 발상이다. 이 항목은 최소 계수를 쓰지 않고, 근과 근 사이에서 두 함수의 기울기와 끝값이 같다는 것을 차례로 보인다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "2 절, Fundamental Theorem of Tropical Algebra 와 그 앞뒤, p.5–6"
    checked: original
    note: "출처는 모든 열대 다항식 함수가 열대 일차 함수의 곱으로 유일하게 쓰인다고 적고, 인수분해가 다항식이 아니라 함수에 대한 것임을 이차식의 예로 보인다. 예시 '삼차 다항식의 인수분해'는 p.5 의 식 (3)과 같은 꼴이다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "1.3 절, Proposition 1.2 와 Example 1.3, p.4, 연습문제 1 의 (4), (5), p.6"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 무한대도 근으로 세어 차수가 d 인 다항식의 근이 중복도까지 d 개라고 적고, 증명은 연습문제 1 의 (5)로 남긴다. 위수가 k 인 근이면 일차식의 k 제곱이 인수로 나온다는 것은 연습문제 1 의 (4)이다. 반례 '계수까지 같지는 않은 인수분해'는 Example 1.3 의 둘째 식과 같은 함수를 다룬다. 이 항목의 m 은 무한대인 근의 위수에 해당한다."
  - ref: akian-bapat-gaubert-min-plus
    loc: "2.2 절, Theorem 2.9, p.7, Proposition 2.10, p.8"
    checked: original
    note: "Theorem 2.9 는 다항식 함수가 일차식의 곱으로 한 가지로 쓰인다는 것이고, Cuninghame-Green 과 Meijer 의 논문을 가리킨다. 출처는 그 인수에서 근과 중복도를 정하고, 근이 미분할 수 없는 점이며 중복도가 기울기의 변화량이라는 것을 Proposition 2.10 에 둔다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\oplus$와 $\odot$는 [[tropical-semiring|열대 반환]]의 열대 연산이다. $F$는 지수 집합이 $A$, 계수가 $(c_i)_{i \in A}$인 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식]]이고 $m = \min A$, $n = \max A$이다. 열대 근과 중복도, $i_-(x)$, $i_+(x)$, "함수로서 같다"는 그 항목의 것이다. 다음이 성립한다.

1. (근 사이에서는 한 항) $\rho_1 < \rho_2 < \cdots < \rho_s$가 $F$의 서로 다른 열대 근 전부라 하자($s \ge 0$).
   - (i) $s = 0$이면 $m = n$이고 모든 실수 $x$에서 $F(x) = c_n + nx$이다.
   - (ii) $s \ge 1$이면 $i_+(\rho_1) = n$이고 $i_-(\rho_s) = m$이며, $1 \le k < s$인 모든 정수 $k$에서 $i_-(\rho_k) = i_+(\rho_{k+1})$이다. $x \le \rho_1$이면 $F(x) = c_n + nx$이고, $x \ge \rho_s$이면 $F(x) = c_m + mx$이며, $1 \le k < s$이고 $\rho_k \le x \le \rho_{k+1}$이면 $F(x) = c_i + ix$($i = i_-(\rho_k)$)이다.
2. (인수분해) 다음을 만족하는 실수의 열 $r_1 \le r_2 \le \cdots \le r_{n-m}$이 정확히 하나 있다. 모든 실수 $x$에서
   $$
   \begin{aligned}
   &F(x) = c_n + mx \\
   &\qquad + \sum_{j=1}^{n-m} \min\{x, r_j\}
   \end{aligned}
   $$
   이다. $m = n$이면 열은 비어 있고 합은 $0$이다. 열대 연산으로 쓰면, $F$는 다음 열대 다항식과 함수로서 같다.
   $$
   \begin{aligned}
   &c_n \odot x^{\odot m} \odot (x \oplus r_1) \\
   &\qquad \odot \cdots \odot (x \oplus r_{n-m})
   \end{aligned}
   $$
3. (항은 열대 근이다) (2)의 열에는 $F$의 열대 근마다 그 근이 중복도와 같은 개수만큼 나오고, 다른 실수는 나오지 않는다. 따라서 $F$의 모든 열대 근의 중복도의 합은 $n - m$이다.
:::

:::english
$\oplus$ and $\odot$ are the tropical operations of the tropical semiring. $F$ is a tropical polynomial in one variable with exponent set $A$ and coefficients $(c_i)_{i \in A}$, and $m = \min A$, $n = \max A$. Tropical roots and multiplicities, $i_-(x)$, $i_+(x)$ and "equal as functions" are those of that entry. The following hold.

1. (One term between roots) Let $\rho_1 < \rho_2 < \cdots < \rho_s$ be all the distinct tropical roots of $F$ ($s \ge 0$).
   - (i) If $s = 0$, then $m = n$ and $F(x) = c_n + nx$ for all real $x$.
   - (ii) If $s \ge 1$, then $i_+(\rho_1) = n$ and $i_-(\rho_s) = m$, and $i_-(\rho_k) = i_+(\rho_{k+1})$ for all integers $k$ with $1 \le k < s$. If $x \le \rho_1$, then $F(x) = c_n + nx$; if $x \ge \rho_s$, then $F(x) = c_m + mx$; and if $1 \le k < s$ and $\rho_k \le x \le \rho_{k+1}$, then $F(x) = c_i + ix$ with $i = i_-(\rho_k)$.
2. (Factorization) There is exactly one sequence of real numbers $r_1 \le r_2 \le \cdots \le r_{n-m}$ with the following property. For all real $x$
   $$
   \begin{aligned}
   &F(x) = c_n + mx \\
   &\qquad + \sum_{j=1}^{n-m} \min\{x, r_j\}.
   \end{aligned}
   $$
   If $m = n$, the sequence is empty and the sum is $0$. In terms of the tropical operations, $F$ is equal as a function to the following tropical polynomial.
   $$
   \begin{aligned}
   &c_n \odot x^{\odot m} \odot (x \oplus r_1) \\
   &\qquad \odot \cdots \odot (x \oplus r_{n-m})
   \end{aligned}
   $$
3. (The terms are the tropical roots) In the sequence of (2) each tropical root of $F$ occurs as many times as its multiplicity, and no other real number occurs. Hence the sum of the multiplicities of all tropical roots of $F$ is $n - m$.
:::

## 직관

$F$의 그래프는 왼쪽에서 오른쪽으로 가며 기울기가 $n$에서 $m$까지 줄어드는 꺾인 선입니다. 근마다 중복도만큼 기울기가 줄어드니, 줄어든 양을 모두 더하면 $n - m$입니다. 이것이 (3)의 뒷부분입니다.

일차식 $x \oplus r = \min\{x, r\}$의 그래프는 기울기 $1$로 올라가다가 $r$에서 평평해집니다. 꺾임을 하나만 가진 가장 단순한 함수입니다. 꺾인 자리가 정해진 그래프는 이런 조각을 자리마다 하나씩 얹어 다시 만들 수 있습니다. 열대 곱셈이 함수의 덧셈이므로, 얹는다는 것이 곧 인수를 곱하는 것입니다.

보통의 다항식에서는 복소수까지 넓혀야 일차식으로 다 쪼개집니다. 여기서는 실수만으로 됩니다. 대신 등식은 다항식의 등식이 아니라 함수의 등식입니다. 계수까지 같게 하려면 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식]]의 예에서 보았듯이 보이지 않는 항을 손보아야 합니다.

## 증명

:::idea
먼저 근이 없는 구간에서는 최솟값을 주는 항이 바뀌지 않는다는 것을 보입니다. 그러면 근마다 왼쪽 기울기와 오른쪽 기울기가 이웃 근의 것과 맞물립니다. 오른쪽 식의 함수도 같은 자리에서 같은 만큼 꺾이므로, 맨 왼쪽 구간에서 시작해 한 구간씩 두 함수가 같다는 것을 확인합니다.
:::

:::hint
두 점 $x < y$ 사이에 근이 없는데 최솟값을 주는 지수가 다르다고 해 봅시다. $x$의 지수가 마지막으로 최솟값을 주는 점은 어떤 점입니까?
:::

:::hint
유일성에는 [[tropical-polynomial-in-one-variable|한 변수 열대 다항식]]의 (3)과 (4)로 충분합니다. $x \oplus r$의 열대 근은 무엇입니까?
:::

:::proof
한 변수 열대 다항식 항목의 항을 "다항식의 (1)"처럼 적는다.

**(가) 근이 없는 구간.** $x < y$이고 $x \le z \le y$인 $z$ 가운데 열대 근이 없으면 $i_-(x) = i_-(y)$임을 보이자. $i = i_-(x)$라 하면 $A_F(x) = \{i\}$이다. $i \notin A_F(y)$라 가정하자. $D(z) = c_i + iz - F(z)$로 두면 $D$는 연속이고(다항식의 (5)의 (i)) $D \ge 0$이며, $D(z) = 0$인 것은 정확히 $i \in A_F(z)$일 때이다. $Z = \{z \in \mathbb{R} : x \le z \le y,\ D(z) = 0\}$은 $x$를 원소로 갖고 위로 유계이므로 [[upper-bound-and-supremum|상한]] $z^*$가 있고([[least-upper-bound-property|상한의 존재]]) $x \le z^* \le y$이다. $D(z^*) > 0$이면 $D$가 연속이므로 $z^*$ 가까이에서 $D > 0$이고, 그러면 $z^*$보다 작은 $Z$의 상계가 있어 모순이다. 따라서 $D(z^*) = 0$이고 $z^* < y$이다. $z^*$는 열대 근이 아니므로 $A_F(z^*) = \{i\}$이고, 다항식의 (3)의 (i)에 의해 $z^* < z < y$이면서 $A_F(z) = \{i\}$인 $z$가 있다. 이것은 $z^*$가 $Z$의 상계라는 것에 모순이다. 그러므로 $i \in A_F(y)$이고, $y$는 열대 근이 아니므로 $A_F(y) = \{i\}$이다.

**(나) 두 끝.** $j \in A$이고 $j < n$이면, $c_n + nx < c_j + jx$인 것은 정확히 $x < \dfrac{c_j - c_n}{n - j}$일 때이다. $A$는 유한집합이므로 이 부등식이 모든 $j \in A - \{n\}$에서 성립하는 실수 $x$가 있고, 그보다 작은 수도 모두 그렇다. 곧 실수 $K$가 있어 $x < K$이면 $A_F(x) = \{n\}$이다. 같은 방법으로 실수 $K'$이 있어 $x > K'$이면 $A_F(x) = \{m\}$이다.

**(1)의 증명.** (i) $s = 0$이면 $K$보다 작은 $x$와, $x$와 $K'$보다 큰 $y$에 (가)를 써서 $n = m$을 얻는다. $A = \{n\}$이므로 $F(x) = c_n + nx$이다.

(ii) 다항식의 (3)의 (i)에 의해 $\rho_1$보다 작고 충분히 가까운 $y$에서 $i_-(y) = i_+(\rho_1)$이다. $x < K$이고 $x < y$인 $x$에서 $y$까지에는 열대 근이 없으므로 (가)에 의해 $i_+(\rho_1) = n$이다. 같은 방법으로 $\rho_s$의 오른쪽에서 $i_-(\rho_s) = m$이다. $1 \le k < s$이면 $\rho_k$보다 크고 충분히 가까운 $x$에서 $i_-(x) = i_-(\rho_k)$, $\rho_{k+1}$보다 작고 충분히 가까운 $y$에서 $i_-(y) = i_+(\rho_{k+1})$이다. $x < y$로 잡으면 (가)에 의해 둘은 같다.

이제 $i = i_-(\rho_k) = i_+(\rho_{k+1})$라 하자. $\rho_k < x < \rho_{k+1}$이면 $\rho_k$에 더 가까운 점과 $x$에 (가)를 써서 $A_F(x) = \{i\}$를 얻는다. $\rho_k$와 $\rho_{k+1}$에서도 $i$는 최솟값을 준다. 따라서 $\rho_k \le x \le \rho_{k+1}$이면 $F(x) = c_i + ix$이다. $x \le \rho_1$일 때와 $x \ge \rho_s$일 때도 (나)의 점과 견주어 같은 방법으로 얻는다.

**(다) 중복도의 합과 (2)의 존재.** $\mu_k = i_+(\rho_k) - i_-(\rho_k)$를 $\rho_k$의 중복도라 하자. (1)의 (ii)에 의해 $s \ge 1$이면 $k = 1, \dots, s$에 걸친 $\mu_k$의 합은 이웃한 항이 지워져 $i_+(\rho_1) - i_-(\rho_s) = n - m$이고, $s = 0$이면 $0 = n - m$이다. 따라서 $\rho_1$을 $\mu_1$번, $\rho_2$를 $\mu_2$번, 차례로 $\rho_s$를 $\mu_s$번 적으면 길이가 $n - m$인 열 $r_1 \le \cdots \le r_{n-m}$이 된다. 구하는 식의 오른쪽을 $G(x)$라 하고 $F = G$를 보이자.

$s = 0$이면 $G(x) = c_n + mx = c_n + nx = F(x)$이다. $s \ge 1$이라 하자. $x \le \rho_1$이면 모든 $\min\{x, r_j\} = x$이므로 $G(x) = c_n + mx + (n - m)x = c_n + nx = F(x)$이다. $1 \le k \le s$이고 $x \ge \rho_k$이며, $k < s$이면 $x \le \rho_{k+1}$이라 하자. $r_j \le \rho_k$인 $j$는 $\mu_1 + \cdots + \mu_k = n - i_-(\rho_k)$개이고 그런 $j$에서 $\min\{x, r_j\} = r_j$이다. 나머지 $j$는 $i_-(\rho_k) - m$개이고 $\min\{x, r_j\} = x$이다. 따라서 이 범위에서 $G(x) - G(\rho_k) = (m + i_-(\rho_k) - m)(x - \rho_k) = i_-(\rho_k)(x - \rho_k)$이고, (1)의 (ii)에 의해 $F(x) - F(\rho_k)$도 같다. $F(\rho_1) = G(\rho_1)$에서 시작해 $k$에 대한 [[mathematical-induction|귀납법]]을 쓰면 모든 $k$에서 $F(\rho_k) = G(\rho_k)$이고 모든 $x$에서 $F(x) = G(x)$이다.

**(라) 유일성과 (3).** $r_1 \le \cdots \le r_{n-m}$을 (2)의 등식을 만족하는 임의의 열이라 하자. 실수 $r$에 대하여 $x \oplus r$는 지수 집합이 $\{0, 1\}$이고 차수 $0$의 계수가 $r$, 차수 $1$의 계수가 $0$인 열대 다항식이고, 열대 근은 $r$ 하나이며 중복도는 $1$이다. $c_n \odot x^{\odot m}$은 지수 집합이 $\{m\}$이고 열대 근이 없다. 이 다항식들의 곱을 $H$라 하면, 다항식의 (4)를 되풀이해 쓸 때 $H$의 함수는 (2)의 오른쪽이고, $H$에서 실수 $x$의 중복도는 $r_j = x$인 $j$의 개수이다. $F$와 $H$는 함수로서 같으므로 다항식의 (3)의 (ii)에 의해 $F$에서 $x$의 중복도도 $r_j = x$인 $j$의 개수이다. 중복도가 $1$ 이상인 것은 정확히 열대 근일 때이므로 (3)의 앞부분이 나온다. 또 $x$마다 $r_j = x$인 $j$의 개수가 $F$로 정해지므로, 크기 순서로 적은 열은 하나뿐이다. (3)의 뒷부분은 (다)에서 보였다.
:::

## 예시와 반례

:::example[삼차 다항식의 인수분해]
$A = \{0, 1, 2, 3\}$이고 계수가 차수 $0$부터 $6, 3, 1, 0$이라 합시다. $F(x) = \min\{6,\ 3 + x,\ 1 + 2x,\ 3x\}$입니다. $3x = 1 + 2x$는 $x = 1$, $1 + 2x = 3 + x$는 $x = 2$, $3 + x = 6$은 $x = 3$에서 성립하고, 각 점에서 두 항이 함께 최솟값을 줍니다. 따라서 $F(x) = \min\{x, 1\} + \min\{x, 2\} + \min\{x, 3\}$입니다. $x = 0$이면 양변이 $0$이고, $x = 10$이면 양변이 $6$입니다.
:::

:::example[가장 작은 지수가 양수인 경우]
$A = \{1, 3\}$이고 $c_1 = 4$, $c_3 = 0$이면 $F(x) = \min\{4 + x, 3x\}$입니다. $m = 1$, $n = 3$이고 $x = 2$가 중복도 $2$인 열대 근입니다. $F(x) = x + 2\min\{x, 2\}$입니다. 근의 개수는 중복도까지 세어 차수 $3$이 아니라 $3 - 1 = 2$입니다.
:::

:::counterexample[계수까지 같지는 않은 인수분해]
$F(x) = \min\{0, 5 + x, 2x\}$는 함수로서 $(x \oplus 0) \odot (x \oplus 0)$과 같습니다. 그러나 곱을 계수까지 계산하면 차수 $1$의 계수는 $5$가 아니라 $0$입니다. 다항식으로서의 인수분해는 아닙니다.
:::

## 확인 질문

:::check[열대 근이 $-1$(중복도 $1$)과 $4$(중복도 $2$)이고 $m = 0$, $c_3 = 0$인 삼차 열대 다항식의 $c_0$은 얼마입니까?]
$F(x) = \min\{x, -1\} + 2\min\{x, 4\}$입니다. $x \ge 4$이면 $F(x) = c_0$이므로 $c_0 = -1 + 8 = 7$입니다.
:::

:::check[$c_n$ 대신 다른 실수 $c$를 놓은 등식 $F(x) = c + mx + \sum \min\{x, r_j\}$도 성립할 수 있습니까?]
없습니다. $x$가 모든 $r_j$보다 작고 충분히 작으면 왼쪽은 $c_n + nx$이고 오른쪽은 $c + nx$이므로 $c = c_n$입니다.
:::
