---
title: 비아르키메데스 절댓값
title_en: Non-Archimedean Absolute Value
aliases: [아르키메데스 절댓값, 강한 삼각부등식, 초거리 부등식, 절댓값의 정수환, non-archimedean absolute value, archimedean absolute value, strong triangle inequality, ring of integers of an absolute value]
kind: definition
field: field-theory
msc: ["12J25", "13A18"]
level: undergrad
summary: "합의 절댓값이 두 절댓값 가운데 큰 것을 넘지 않는 절댓값을 비아르키메데스 절댓값이라 한다. 두 원소의 절댓값이 다르면 합의 절댓값은 큰 쪽과 같고, 유한 합에서도 절댓값이 가장 큰 항이 하나뿐이면 합의 절댓값이 그 항의 절댓값이다. 절댓값이 1 이하인 원소 전체는 부분환이고, 절댓값이 1 보다 작은 원소 전체가 그 환의 하나뿐인 극대 아이디얼이다."
requires: [absolute-value-on-a-field, field, finite-sums-in-a-ring, subring, ideal, maximal-and-prime-ideals, absolute-value, modulus-of-complex-number]
sources:
  - ref: stein-algebraic-number-theory
    loc: "13.2 Types of Valuations, Definition 13.2.4, 식 (13.2.1), Lemma 13.2.5, p.138–139; Definition 13.2.6 과 Lemma 13.2.7 의 증명 뒤의 문단, p.139"
    checked: original
    note: "출처는 valuation 의 정의의 상수 C 를 1 로 잡을 수 있을 때 non-archimedean 이라 하고 그것이 식 (13.2.1)의 부등식과 같음을 보인다. (1)이 이에 해당한다. Lemma 13.2.5 는 |b| < |a| 이면 |a + b| = |a| 라는 진술이고 (2)의 (i)이다. 출처는 |a| ≤ 1 인 원소의 집합을 'ring of integers of K with respect to | · |' 라 부르고, |a| < 1 인 원소의 집합이 그 극대 아이디얼임을 보인다. 그것이 하나뿐인 극대 아이디얼이라는 말은 Example 13.2.9 의 local ring 이라는 말에 p진 절댓값의 경우로 나온다."
  - ref: semmes-p-adic-numbers
    loc: "p.1, 식 (4)와 그 뒤의 설명"
    checked: original
    note: "출처는 이 부등식을 삼각부등식의 ultrametric version 이라 부른다. 자명한 절댓값(출처는 이름을 붙이지 않는다)이 이 부등식을 만족한다는 말도 p.1 에 있다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Analytic perspective 절, Ultrametric space 소절의 Proposition, tex/calculus/p-adic.tex:365–374"
    checked: original
    note: "출처는 p진 정수에서 이 부등식을 'strong triangle inequality' 라 부르고, 두 절댓값이 다르면 등호가 성립한다고 적는다. (2)의 (i)이 이에 해당한다. 증명은 적혀 있지 않다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/PadicNorm.lean:191 (nonarchimedean), :222 (add_eq_max_of_ne), :279 (sum_lt), :284 (sum_le)"
    checked: original
    note: "p진 절댓값의 경우의 강한 삼각부등식, (2)의 (i), (3)의 (i)에 해당하는 정리이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$K$는 [[field|체]]이고 $|\cdot|$은 $K$ 위의 [[absolute-value-on-a-field|절댓값]]이다. 두 실수의 최대 $\max\{a, b\}$는 [[absolute-value]]의 것이고, 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

$|\cdot|$이 **비아르키메데스 절댓값**(non-archimedean absolute value)인 것은 정확히 모든 $x, y \in K$에 대하여
$$
|x + y| \le \max\{|x|, |y|\}
$$
일 때이다. 이 부등식을 **강한 삼각부등식**(strong triangle inequality)이라 한다. 비아르키메데스가 아닌 절댓값을 **아르키메데스 절댓값**(archimedean absolute value)이라 한다.

다음이 성립한다. (2), (3), (4)에서 $|\cdot|$은 비아르키메데스 절댓값이고 $x, y \in K$이다.

1. (확인할 조건) 함수 $g : K \to \mathbb{R}$가 모든 $x, y \in K$에서 다음 세 조건을 만족하면 $g$는 비아르키메데스 절댓값이다. 거꾸로 비아르키메데스 절댓값은 세 조건을 만족한다.
   - (i) $0 \le g(x)$이고, $g(x) = 0$인 것은 정확히 $x = 0$일 때이다.
   - (ii) $g(xy) = g(x)g(y)$이다.
   - (iii) $g(x) \le 1$이면 $g(1 + x) \le 1$이다.
2. (값이 다른 두 원소)
   - (i) $|x| \ne |y|$이면 $|x + y| = |x - y| = \max\{|x|, |y|\}$이다.
   - (ii) $|x - y| < |y|$이면 $|x| = |y|$이다.
   - (iii) $|x - y| \le \max\{|x|, |y|\}$이다.
3. (유한 합) $m$, $n$이 $m \le n$인 정수이고, $m \le k \le n$인 정수 $k$마다 $a_k \in K$가 정해져 있다고 하자.
   - (i) 실수 $c$가 그 모든 $k$에서 $|a_k| \le c$를 만족하면 $\bigl|\sum_{k=m}^{n} a_k\bigr| \le c$이다. 그 모든 $k$에서 $|a_k| < c$이면 $\bigl|\sum_{k=m}^{n} a_k\bigr| < c$이다.
   - (ii) $m \le l \le n$인 정수 $l$이 있어 $l$과 다른 모든 번호 $k$에서 $|a_k| < |a_l|$이면 $\bigl|\sum_{k=m}^{n} a_k\bigr| = |a_l|$이다.
4. (정수환) 이 (4)에서만 $O = \{x \in K : |x| \le 1\}$, $\mathfrak{m} = \{x \in K : |x| < 1\}$로 쓴다. $O$를 **$|\cdot|$의 정수환**(ring of integers)이라 한다.
   - (i) $O$는 $1 \in O$인 $K$의 [[subring|부분환]]이다.
   - (ii) $O$의 가역원 전체의 집합은 $\{x \in K : |x| = 1\}$이다.
   - (iii) $\mathfrak{m}$은 $O$의 [[maximal-and-prime-ideals|극대 아이디얼]]이고, $O$의 모든 진아이디얼은 $\mathfrak{m}$에 포함된다. 따라서 $O$의 극대 아이디얼은 $\mathfrak{m}$ 하나뿐이다.
   - (iv) $x \in K$이고 $x \notin O$이면 $x \ne 0$이고 $x^{-1} \in \mathfrak{m}$이다. $O = K$인 것은 정확히 $|\cdot|$이 자명한 절댓값일 때이다.
5. (예) 자명한 절댓값은 비아르키메데스 절댓값이다. $\mathbb{R}$과 $\mathbb{C}$의 보통 절댓값, $\mathbb{Q}$의 보통 절댓값 $|\cdot|_{\infty}$는 아르키메데스 절댓값이다.
:::

:::english
Let $K$ be a field and $|\cdot|$ an absolute value on $K$. For real numbers $a, b$, $\max\{a, b\}$ is their maximum, and $\sum$ denotes finite sums in $K$.

The absolute value $|\cdot|$ is **non-archimedean** if and only if $|x + y| \le \max\{|x|, |y|\}$ for all $x, y \in K$. This inequality is called the **strong triangle inequality**. An absolute value that is not non-archimedean is called **archimedean**.

The following hold. In (2), (3), (4), $|\cdot|$ is a non-archimedean absolute value and $x, y \in K$.

1. (Conditions to check) If a function $g : K \to \mathbb{R}$ satisfies the following three conditions for all $x, y \in K$, then $g$ is a non-archimedean absolute value. Conversely, every non-archimedean absolute value satisfies them.
   - (i) $0 \le g(x)$, and $g(x) = 0$ exactly when $x = 0$.
   - (ii) $g(xy) = g(x)g(y)$.
   - (iii) If $g(x) \le 1$ then $g(1 + x) \le 1$.
2. (Two elements with different values)
   - (i) If $|x| \ne |y|$ then $|x + y| = |x - y| = \max\{|x|, |y|\}$.
   - (ii) If $|x - y| < |y|$ then $|x| = |y|$.
   - (iii) $|x - y| \le \max\{|x|, |y|\}$.
3. (Finite sums) Let $m \le n$ be integers and let $a_k \in K$ be given for each integer $k$ with $m \le k \le n$.
   - (i) If a real number $c$ satisfies $|a_k| \le c$ for all these $k$, then $\bigl|\sum_{k=m}^{n} a_k\bigr| \le c$. If $|a_k| < c$ for all these $k$, then $\bigl|\sum_{k=m}^{n} a_k\bigr| < c$.
   - (ii) If there is an integer $l$ with $m \le l \le n$ such that $|a_k| < |a_l|$ for every index $k$ other than $l$, then $\bigl|\sum_{k=m}^{n} a_k\bigr| = |a_l|$.
4. (Ring of integers) In this item only, write $O = \{x \in K : |x| \le 1\}$ and $\mathfrak{m} = \{x \in K : |x| < 1\}$. We call $O$ the **ring of integers of $|\cdot|$**.
   - (i) $O$ is a subring of $K$ with $1 \in O$.
   - (ii) The set of units of $O$ is $\{x \in K : |x| = 1\}$.
   - (iii) $\mathfrak{m}$ is a maximal ideal of $O$, and every proper ideal of $O$ is contained in $\mathfrak{m}$. Hence $\mathfrak{m}$ is the only maximal ideal of $O$.
   - (iv) If $x \in K$ and $x \notin O$, then $x \ne 0$ and $x^{-1} \in \mathfrak{m}$. We have $O = K$ if and only if $|\cdot|$ is the trivial absolute value.
5. (Examples) The trivial absolute value is non-archimedean. The usual absolute values of $\mathbb{R}$ and $\mathbb{C}$, and the usual absolute value $|\cdot|_{\infty}$ of $\mathbb{Q}$, are archimedean.
:::

## 직관

실수에서는 작은 수도 여러 번 더하면 얼마든지 커집니다. 아르키메데스 성질이 말하는 것이 이것입니다. 비아르키메데스 절댓값에서는 그런 일이 없습니다. 값이 $c$ 이하인 원소를 몇 개 더하든 합의 값은 여전히 $c$ 이하입니다.

이 차이가 계산을 크게 바꿉니다. 두 원소의 값이 다르면 작은 쪽은 합의 값에 아무 흔적도 남기지 않습니다. 큰 쪽 $y$가 $y = (x + y) - x$라서, 합의 값이 $|y|$보다 작다면 $|y|$가 자기보다 작은 두 값의 최대 이하가 되기 때문입니다. 실수라면 상쇄가 얼마나 일어났는지 따져야 할 자리에서, 여기서는 "값이 가장 큰 항이 하나뿐인가"만 확인하면 됩니다. 두 원소의 값이 같을 때는 합의 값이 줄어들 수 있고, 그때만 따로 살펴봅니다.

또 하나의 차이는 값이 $1$ 이하인 원소들이 덧셈에 닫혀 있다는 것입니다. 실수의 구간 $[-1, 1]$은 $1 + 1$에서 벌써 깨집니다. 비아르키메데스 절댓값에서는 이 집합이 환이 되고, 그 안의 나눗셈은 절댓값만 보고 판정할 수 있습니다.

## 성질의 증명

:::proof
[[absolute-value]]의 (10)에 있는 최대의 성질을 되풀이해 쓴다.

**(1).** $g$가 세 조건을 만족한다고 하자. $x, y \in K$에 대하여 $g(x + y) \le \max\{g(x), g(y)\}$를 보인다. 식이 $x$와 $y$에 대해 대칭이므로 $g(x) \le g(y)$라 해도 된다. $y = 0$이면 $g(x) \le 0$이므로 $x = 0$이고 양변이 $0$이다. $y \ne 0$이면 $g(y) > 0$이고, $x = (xy^{-1})y$이므로 $g(x) = g(xy^{-1})g(y)$, 곧 $g(xy^{-1}) = g(x)g(y)^{-1} \le 1$이다. 조건 (iii)에 의해 $g(1 + xy^{-1}) \le 1$이고
$$
\begin{aligned}
g(x + y) &= g\bigl((1 + xy^{-1})y\bigr) \\
&= g(1 + xy^{-1})\,g(y) \\
&\le g(y)
\end{aligned}
$$
이다. $g$의 값은 $0$ 이상이므로 $\max\{g(x), g(y)\} \le g(x) + g(y)$이고, 따라서 $g$는 [[absolute-value-on-a-field|체 위의 절댓값]]의 삼각부등식도 만족한다. 곧 $g$는 비아르키메데스 절댓값이다. 거꾸로 비아르키메데스 절댓값 $|\cdot|$이 $|x| \le 1$을 만족하면 $|1 + x| \le \max\{|1|, |x|\} = 1$이고, 나머지 두 조건은 절댓값의 정의에 있다.

**(2).** (iii) $|-y| = |y|$이므로 $|x - y| = |x + (-y)| \le \max\{|x|, |y|\}$이다.

(i) $|x| < |y|$라 하자. 강한 삼각부등식에 의해 $|x + y| \le |y|$이다. 또 $y = (x + y) - x$이므로 (iii)에 의해 $|y| \le \max\{|x + y|, |x|\}$이다. 오른쪽의 최대가 $|x|$이면 $|y| \le |x|$가 되어 가정과 어긋나므로 최대는 $|x + y|$이고, $|y| \le |x + y|$이다. 따라서 $|x + y| = |y| = \max\{|x|, |y|\}$이다. $|y| < |x|$이면 $x$와 $y$를 바꾸어 같은 결론을 얻는다. $|-y| = |y|$이므로 $y$ 대신 $-y$를 넣으면 $|x - y|$의 경우를 얻는다.

(ii) $x = (x - y) + y$이고 $|x - y| \ne |y|$이므로 (i)에 의해 $|x| = \max\{|x - y|, |y|\} = |y|$이다.

**(3).** (i) $m$을 고정하고 $n \ge m$에 대한 귀납으로 보인다. $n = m$이면 합은 $a_m$이다. $n$에서 성립하면 [[finite-sums-in-a-ring|환의 유한 합]]의 (2)에 의해 $\bigl|\sum_{k=m}^{n+1} a_k\bigr|$는 $\bigl|\sum_{k=m}^{n} a_k\bigr|$와 $|a_{n+1}|$의 최대 이하이고, 최대는 두 수 가운데 하나이므로 두 수가 모두 $c$ 이하이면 $c$ 이하, 모두 $c$보다 작으면 $c$보다 작다.

(ii) $m = n$이면 합은 $a_l$이다. $m < n$이라 하자. 그러면 $l$과 다른 번호 $k$가 있고 $0 \le |a_k| < |a_l|$이므로 $|a_l| > 0$이다. $b_l = 0$이고 $k \ne l$이면 $b_k = a_k$로 두자. 모든 $k$에서 $|b_k| < |a_l|$이므로 (i)에 의해 $s = \sum_{k=m}^{n} b_k$는 $|s| < |a_l|$이다. $a_k - b_k$는 $k = l$에서만 $0$이 아닐 수 있고 그 값이 $a_l$이므로, 같은 항목의 (6)의 (ii)와 (v)에 의해 $\sum_{k=m}^{n} a_k = s + a_l$이다. (2)의 (i)에 의해 이 합의 절댓값은 $|a_l|$이다.

**(4).** (i) $|1| = 1$이므로 $1 \in O$이다. $x, y \in O$이면 (2)의 (iii)에 의해 $|x - y| \le 1$이고 $|xy| = |x|\,|y| \le 1$이다. [[subring|부분환]]의 (2)에 의해 $O$는 부분환이다.

(ii) $x$가 $O$의 가역원이면 $xz = 1$인 $z \in O$가 있고 $|x|\,|z| = 1$, $|x| \le 1$, $|z| \le 1$이다. $|x| < 1$이면 $|x|\,|z| \le |x| < 1$이 되어 어긋나므로 $|x| = 1$이다. 거꾸로 $|x| = 1$이면 $x \ne 0$이고 $|x^{-1}| = |x|^{-1} = 1$이므로 $x^{-1} \in O$이고 $x$는 $O$의 가역원이다.

(iii) $0 \in \mathfrak{m}$이다. $x, y \in \mathfrak{m}$이고 $z \in O$이면 $|x - y| \le \max\{|x|, |y|\} < 1$이고 $|zx| = |z|\,|x| \le |x| < 1$이다. $O$는 가환환이므로 [[ideal|아이디얼]]의 (1)에 의해 $\mathfrak{m}$은 $O$의 아이디얼이고, $1 \notin \mathfrak{m}$이므로 진아이디얼이다(같은 항목의 (4)). $J$를 $O$의 진아이디얼이라 하자. $x \in J$이고 $|x| = 1$이면 (ii)에 의해 $x^{-1} \in O$이고 $1 = x^{-1}x \in J$가 되어 $J = O$이다. 이것은 $J$가 진아이디얼이라는 것과 어긋나므로 $J$의 모든 원소의 절댓값은 $1$보다 작고, $J \subseteq \mathfrak{m}$이다. 따라서 $\mathfrak{m} \subseteq J$인 아이디얼 $J$는 $\mathfrak{m}$이거나 $O$이므로 $\mathfrak{m}$은 극대 아이디얼이다. $M$이 $O$의 극대 아이디얼이면 $M \subseteq \mathfrak{m}$이고 $\mathfrak{m} \ne O$이므로 $M = \mathfrak{m}$이다.

(iv) $x \notin O$이면 $|x| > 1$이므로 $x \ne 0$이고 $|x^{-1}| = |x|^{-1} < 1$이다. $O = K$인 것은 $|a| > 1$인 $a \in K$가 없다는 것이고, [[absolute-value-on-a-field|체 위의 절댓값]]의 (3)의 (ii)에 의해 이것은 정확히 $|\cdot|$이 자명할 때이다.

**(5).** 자명한 절댓값의 값은 $0$과 $1$뿐이다. $x + y = 0$이면 왼쪽이 $0$이고, $x + y \ne 0$이면 $x$와 $y$ 가운데 하나는 $0$이 아니므로 $\max\{|x|, |y|\} = 1 = |x + y|$이다. 나머지 세 절댓값에서는 $|1 + 1| = 2$이고 $\max\{|1|, |1|\} = 1$이므로 강한 삼각부등식이 깨진다($\mathbb{C}$에서는 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해 $|1 + 1| = 2$이다).
:::

## 예시와 반례

:::example[값만 보고 합의 크기 정하기]
비아르키메데스 절댓값을 준 체에서 $|x| = 1/2$, $|y| = 3$, $|z| = 1/5$이라 합시다. $x$, $y$, $z$가 무엇인지 몰라도 (3)의 (ii)에 의해 $|x + y + z| = 3$입니다. $|xz + 1|$은 어떨까요? $|xz| = 1/10$이고 $|1| = 1$이므로 $|xz + 1| = 1$입니다. 보통 절댓값을 준 실수라면 이 정보만으로는 $|x + y + z|$가 $2.3$과 $3.7$ 사이라는 것밖에 알 수 없습니다.
:::

:::example[자명한 절댓값의 정수환]
자명한 절댓값에서는 $O = K$이고 $\mathfrak{m} = \{0\}$입니다. (4)의 (iii)은 이때 "체의 진아이디얼은 $\{0\}$뿐이다"라는 말이 됩니다.
:::

:::counterexample[값이 같은 두 원소의 합]
(2)의 (i)에서 $|x| \ne |y|$라는 가정은 뺄 수 없습니다. 아무 비아르키메데스 절댓값에서 $x = 1$, $y = -1$이면 $|x| = |y| = 1$이지만 $|x + y| = 0$입니다. 값이 같은 두 원소의 합에 대해 말할 수 있는 것은 $|x + y| \le |x|$뿐입니다.
:::

:::counterexample[실수의 닫힌구간]
아르키메데스 절댓값에서는 (4)의 (i)이 깨질 수 있습니다. 보통 절댓값을 준 $\mathbb{R}$에서 $\{x \in \mathbb{R} : |x| \le 1\}$은 닫힌구간 $[-1, 1]$이고, $1$과 $-1$이 들어 있지만 $1 - (-1) = 2$가 들어 있지 않으므로 부분환이 아닙니다.
:::

## 확인 질문

:::check[비아르키메데스 절댓값에서 $|x + y| < |x|$이면 $|y|$는 얼마일까요?]
$|y| = |x|$입니다. $|x| \ne |y|$라면 (2)의 (i)에 의해 $|x + y| = \max\{|x|, |y|\} \ge |x|$가 되어 가정과 어긋납니다.
:::

:::check[$K$ 위의 절댓값 $|\cdot|$이 $|1 + 1| > 1$을 만족하면 비아르키메데스일 수 있을까요?]
없습니다. 비아르키메데스이면 $|1 + 1| \le \max\{|1|, |1|\} = 1$이어야 합니다.
:::
