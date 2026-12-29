---
title: 셰발리–워닝 정리
title_en: The Chevalley–Warning Theorem
aliases: [셰발리 정리, 워닝 정리, 유한체 위의 공통 영점의 개수, Chevalley theorem, Warning theorem, Chevalley–Warning theorem]
kind: theorem
field: combinatorics
msc: ["11D79", "11T06"]
level: undergrad
summary: 유한체 위의 0 이 아닌 다항식들의 전체 차수의 합이 변수의 수보다 작으면 공통 영점의 개수가 표수의 배수임을 증명한다. 따라서 공통 영점이 하나 있으면 또 하나가 있고, 상수항이 모두 0 이면 원점이 아닌 공통 영점이 있다.
requires: [set, function, finite-set, number-of-elements-is-unique, number-of-functions, divisibility, prime-number, ring, field, characteristic-of-a-ring, order-of-a-finite-field, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, polynomial-ring-in-several-variables, substitution-in-several-variables, total-degree-and-homogeneous-polynomials, power-sums-over-a-finite-field]
proof: full
sources:
  - ref: mathlib4-chevalley-warning
    loc: "char_dvd_card_solutions_of_sum_lt, ChevalleyWarning.lean:108; char_dvd_card_solutions, ChevalleyWarning.lean:177; 파일 머리의 설명, ChevalleyWarning.lean:13–35"
    checked: original
    note: "앞의 정리가 이 항목의 (1)이고 뒤의 것은 다항식이 하나인 경우이다. 증명도 같은 길이다: 1 − f_i^(q−1) 들을 곱한 다항식의 값을 모든 점에서 더하면 공통 영점의 개수가 되고, 전체 차수가 작으므로 그 합이 0 이다. 출처의 진술은 영다항식을 빼지 않는다."
  - ref: freed-combinatorial-nullstellensatz
    loc: "Theorem 3 (Chevalley) 과 그 증명, p. 2; 1.1절, p. 3; Theorem 4, p. 3"
    checked: original
    note: "Theorem 3 은 원소가 p 개인 체에서 공통 영점이 하나 있으면 또 하나 있다는 것으로, 이 항목의 (2)의 앞부분에 해당한다. 증명은 같은 곱 ∏(1 − P_i^(p−1)) 에 그 영점에서의 값을 지우는 다항식을 더해 조합적 영점정리를 쓴다. 1.1절은 영점을 하나씩 지우는 것을 되풀이하여 개수가 p 의 배수라는 것을 얻고, 각주에서 이것이 아무 유한체로 넓혀진다고 적는다. Theorem 4 는 차수의 합이 변수의 수 이하인 경우에 개수를 법 p 로 적는 정리이고, 이 항목은 그것을 쓰지 않는다. 이 항목은 영점정리 대신 유한체의 거듭제곱의 합을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F$가 유한체([[order-of-a-finite-field|유한체의 원소 개수]]의 뜻)이고 $p = \operatorname{char} F$라 하자. $p$는 소수이다. $n$이 자연수이고 $m$이 $0$ 이상인 정수이며 $f_1, \dots, f_m$이 $F[X_1, \dots, X_n]$의 $0$이 아닌 다항식이라 하자. $F^n$과 값 $f_j(x)$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 것이고, 전체 차수 $\operatorname{tdeg}$와 동차다항식은 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다. 모든 항이 $0$인 $F^n$의 원소를 $\mathbf{0}$으로 쓴다.

모든 $j \in \{1, \dots, m\}$에서 $f_j(x) = 0$인 $x \in F^n$을 $f_1, \dots, f_m$의 **공통 영점**(common zero)이라 하고, 공통 영점의 개수를 $N$이라 하자.
$$
\begin{aligned}
&\operatorname{tdeg} f_1 + \cdots + \operatorname{tdeg} f_m \\
&\quad < n
\end{aligned}
$$
이면 다음이 성립한다.

1. (워닝) $p \mid N$이다.
2. (셰발리) 공통 영점이 하나라도 있으면 $N \ge p \ge 2$이다. 특히 $f_1, \dots, f_m$의 상수항이 모두 $0$이면 $\mathbf{0}$이 아닌 공통 영점이 있다.
3. (동차다항식 하나) $d$가 $1 \le d < n$인 정수이고 $f \in F[X_1, \dots, X_n]$이 $0$이 아닌 $d$차 동차다항식이면 $f(x) = 0$이고 $x \ne \mathbf{0}$인 $x \in F^n$이 있다.
:::

:::english
Let $F$ be a finite field and let $p = \operatorname{char} F$, which is a prime number. Let $n$ be a positive integer, let $m$ be a nonnegative integer, and let $f_1, \dots, f_m$ be nonzero polynomials in $F[X_1, \dots, X_n]$. $F^n$ and the values $f_j(x)$ are those of substitution in several variables, and $\operatorname{tdeg}$ is the total degree. We write $\mathbf{0}$ for the element of $F^n$ all of whose terms are $0$.

An $x \in F^n$ with $f_j(x) = 0$ for all $j \in \{1, \dots, m\}$ is called a **common zero** of $f_1, \dots, f_m$. Let $N$ be the number of common zeros. If
$$
\begin{aligned}
&\operatorname{tdeg} f_1 + \cdots + \operatorname{tdeg} f_m \\
&\quad < n,
\end{aligned}
$$
then the following hold.

1. (Warning) $p \mid N$.
2. (Chevalley) If there is at least one common zero, then $N \ge p \ge 2$. In particular, if the constant terms of $f_1, \dots, f_m$ are all $0$, then there is a common zero other than $\mathbf{0}$.
3. (One homogeneous polynomial) If $d$ is an integer with $1 \le d < n$ and $f \in F[X_1, \dots, X_n]$ is a nonzero homogeneous polynomial of degree $d$, then there is $x \in F^n$ with $f(x) = 0$ and $x \ne \mathbf{0}$.
:::

## 직관

일차방정식만 있으면 이것은 선형대수의 익숙한 사실입니다. 상수항이 $0$인 일차방정식의 개수가 미지수의 개수보다 적으면 $0$이 아닌 해가 있습니다. 셰발리–워닝 정리는 유한체에서는 차수가 높은 방정식도 그렇게 셀 수 있다고 말합니다. 이차방정식 하나는 일차방정식 두 개, 삼차방정식 하나는 세 개의 값을 치른다고 치고, 치른 값의 합이 미지수의 개수보다 작으면 됩니다.

실수에서는 이런 일이 없습니다. $x^2 + y^2 + z^2 = 0$은 미지수가 셋이고 차수가 $2$이지만 실수해는 원점뿐입니다. 유한체에서는 (3)에 의해 $x^2 + y^2 + z^2 = 0$에 언제나 원점이 아닌 해가 있습니다.

증명은 출석부에 표시를 하듯이 공통 영점을 셉니다. 공통 영점이면 $1$, 아니면 $0$을 값으로 갖는 다항식을 만들어 모든 점에서 더하면 $N$이 $F$의 원소로 나옵니다. 그 다항식의 차수가 낮으면 [[power-sums-over-a-finite-field|유한체의 거듭제곱의 합]]에 의해 합이 $0$이고, $F$에서 $0$이라는 것은 $N$이 $p$의 배수라는 뜻입니다.

## 증명

:::idea
$q = |F|$일 때 $1 - f_j(x)^{q-1}$은 $f_j(x) = 0$이면 $1$이고 아니면 $0$이다. 이것들을 곱한 다항식의 값을 모든 점에서 더하면 $N \cdot 1$이고, 전체 차수가 $n(q - 1)$보다 작으므로 그 합은 $0$이다.
:::

:::hint
$F$의 $0$이 아닌 원소의 $q - 1$제곱은 $1$입니다.
:::

:::hint
(2)의 특별한 경우에는 $\mathbf{0}$이 공통 영점입니다. $N$이 $1$일 수 있을까요?
:::

:::proof
$q = |F|$라 하자. $F$에는 서로 다른 두 원소 $0$, $1$이 있으므로 $q - 1 \ge 1$이다.

**1의 증명.** $F[X_1, \dots, X_n]$에서
$$
\begin{aligned}
P = {}&(1 - f_1^{q-1}) \cdots \\
&\cdot (1 - f_m^{q-1})
\end{aligned}
$$
로 두자($m = 0$이면 $P = 1$이다).

*값.* $x \in F^n$이라 하자. [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (2)에 의해 $P(x)$는 $1 - f_j(x)^{q-1}$들의 곱이다. $f_j(x) = 0$이면 $q - 1 \ge 1$이므로 $1 - f_j(x)^{q-1} = 1$이고, $f_j(x) \ne 0$이면 [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $1 - f_j(x)^{q-1} = 0$이다. 따라서 $x$가 공통 영점이면 $P(x) = 1$이고, 아니면 $P(x) = 0$이다. $F^n$은 유한집합이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)과 (4)의 (iii)에 의해
$$
\sum_{x \in F^n} P(x) = N \cdot 1
$$
이다.

*전체 차수.* [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (3)의 (ii), (iii)에 의해 $1 - f_j^{q-1}$은 $0$이거나 전체 차수가 $(q - 1) \operatorname{tdeg} f_j$ 이하이다. 다시 (iii)에 의해 $P$는 $0$이거나
$$
\begin{aligned}
&\operatorname{tdeg} P \\
&\ \le (q - 1)(\operatorname{tdeg} f_1 + \cdots + \operatorname{tdeg} f_m) \\
&\ < (q - 1)\,n
\end{aligned}
$$
이다. [[power-sums-over-a-finite-field|유한체의 거듭제곱의 합]]의 (3)에 의해 $\sum_{x \in F^n} P(x) = 0$이다.

그러므로 $N \cdot 1 = 0$이고, [[characteristic-of-a-ring|환의 표수]]의 (1)에 의해 $p \mid N$이다.

**2의 증명.** 공통 영점이 있으면 $N \ge 1$이고, (1)에 의해 $N$은 $p$의 배수이므로 $N \ge p \ge 2$이다. $f_j$의 상수항은 $f_j(\mathbf{0})$이므로, 상수항이 모두 $0$이면 $\mathbf{0}$이 공통 영점이다. $N \ge 2$이므로 $\mathbf{0}$이 아닌 공통 영점이 있다.

**3의 증명.** $m = 1$, $f_1 = f$로 두면 $\operatorname{tdeg} f = d < n$이다. $d \ge 1$이고 $f$의 받침의 원소의 전체 차수는 모두 $d$이므로 상수항은 $0$이다. (2)를 쓰면 된다.
:::

## 예시와 반례

:::example[법 3 의 이차식과 일차식]
$\mathbb{Z}_3[X_1, X_2, X_3, X_4]$에서 $f_1 = X_1^2 + X_2^2 + X_3^2 + X_4^2$과 $f_2 = X_1 + X_2 + X_3 + X_4$는 차수의 합이 $3 < 4$이고 상수항이 $0$입니다. (2)에 의해 $\mathbf{0}$이 아닌 공통 영점이 있습니다. 예컨대 $([1], [1], [1], [0])$에서 $f_1$의 값과 $f_2$의 값은 모두 $[3] = [0]$입니다.
:::

:::example[공통 영점이 없는 경우]
$\mathbb{Z}_2[X_1, X_2, X_3]$에서 $f_1 = X_1$과 $f_2 = X_1 + 1$은 차수의 합이 $2 < 3$이지만 공통 영점이 없습니다. $N = 0$도 $2$의 배수이므로 (1)과 맞습니다. (2)는 공통 영점이 하나 있을 때에만 더 있다고 말합니다.
:::

:::counterexample[차수의 합이 변수의 수와 같을 때]
$F$가 유한체이고 $f_j = X_j$($1 \le j \le n$)이면 차수의 합은 $n$이고 공통 영점은 $\mathbf{0}$ 하나뿐입니다. $N = 1$은 $p$의 배수가 아닙니다. 가정의 부등호 $<$를 $\le$로 바꿀 수 없습니다.
:::

:::counterexample[무한체]
$\mathbb{R}[X_1, X_2, X_3]$의 $X_1^2 + X_2^2 + X_3^2$은 $2$차 동차다항식이고 변수는 셋이지만, $\mathbb{R}^3$에서의 영점은 $\mathbf{0}$뿐입니다. (3)에서 $F$가 유한체라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$n \ge 1$이고 $m = 0$이면 정리는 무엇을 말하는가?]
조건이 없으므로 $F^n$의 모든 점이 공통 영점이고 $N = q^n$입니다. $q$는 $p$의 거듭제곱이므로 실제로 $p \mid q^n$입니다.
:::

:::check[$f_1, \dots, f_m$ 가운데 하나가 $0$이 아닌 상수이면 어떻게 되는가?]
그 상수 다항식의 전체 차수는 $0$이므로 가정을 어기지 않습니다. 그 다항식의 값은 $0$이 되지 않으므로 공통 영점이 없고 $N = 0$입니다. 상수항이 $0$이 아니므로 (2)의 특별한 경우에는 해당하지 않습니다.
:::
