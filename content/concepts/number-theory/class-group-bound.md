---
title: 아이디얼 류의 비둘기집 어림
title_en: Pigeonhole Bound for Ideal Classes
aliases: [비둘기집 어림, 노름이 작은 원소, 류마다 노름이 작은 아이디얼, pigeonhole bound, class group bound]
kind: theorem
field: number-theory
msc: ["11R29", "11R11"]
level: undergrad
summary: 이차 수체의 정수환 𝒪_d 의 {0} 이 아닌 아이디얼 I 의 노름이 n 이면, 정수 좌표가 작은 원소를 n 개보다 많이 늘어놓고 비둘기집 원리를 몫환 𝒪_d/I 에 써서, I 에 0 이 아니고 |Nm_d(α)| ≤ B_d·n 인 원소 α 가 있음을 보인다. 여기서 B_d 는 d < 0 이면 d ≡ 2, 3 (mod 4) 일 때 2√|d|, d ≡ 1 일 때 1 + √(1 − d) 이고, d > 0 이면 √d 이다. 그 결과 모든 아이디얼 류에 노름이 B_d 이하인 아이디얼이 있다.
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, absolute-value, triangle-inequality, floor-function, finite-set, number-of-elements-is-unique, cartesian-product, number-of-elements-of-finite-vector-space, pigeonhole-principle, quotient-ring, ideal, squarefree-integer-for-quadratic-fields, quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field, quadratic-integer-ring-as-lattice, ideals-of-quadratic-integer-ring-are-lattices, norm-of-an-ideal-in-quadratic-ring, conjugate-ideal, ideal-generated-by-two-elements-in-quadratic-ring, ideal-norm-of-principal-ideal, ideal-norm-examples, cancellation-and-divisibility-of-ideals, multiplicativity-of-ideal-norm, ideal-class-relation, ideal-class-group]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.1절, Theorem 7.1.2, p.78; Example 7.1.3, Example 7.1.4, p.78–79; 증명의 방침 문단 p.79; Lemma 7.1.5, p.80; Theorem 7.1.2 의 증명, p.81–82"
    checked: original
    note: "Theorem 7.1.2 는 r, s 에만 기대는 상수 C_{r,s} 가 있어 모든 아이디얼 류에 노름이 C_{r,s}·√|d_K| 이하인 정수 아이디얼이 있다고 진술하고, C_{r,s} = (4/π)^s·n!/nⁿ 으로 잡을 수 있다고 적는다. 이 항목의 (5)는 같은 꼴을 이차 수체에서 상수 B_d 로 진술한 것이다. Example 7.1.4 는 ℚ(√10) 의 민코프스키 상수를 √10 으로 계산하고, 그래서 모든 류가 노름 1, 2, 3 의 아이디얼로 대표된다고 적는다. 이 값은 이 항목의 B_10 = √10 과 같다. Example 7.1.4 는 류의 대표로 (3, 2 + √10) 을 다루고, 예시 'd = 10 에서 날카로운 판이 주는 원소'의 A 가 같은 아이디얼이다. Example 7.1.3 은 ℚ(i) 에서 상수가 4/π < 2 이므로 모든 류에 노름 1 인 아이디얼 O_K 가 있어 류군이 자명하다고 적는다. 확인 질문 'd = −1 이면 (5)의 J 의 노름은 무엇일 수 있는가?' 가 같은 체를 상수 B_{−1} = 2 로 본다. p.79 의 방침 문단은 '0 이 아닌 a ∈ K 로 노름이 아주 작고 aI 가 정수 아이디얼인 것을 찾는다'고 적는다. 증명(p.81–82)은 Lemma 7.1.5(블리히펠트: 부피가 2ⁿ·Vol(V/L) 이상인 대칭 볼록집합에는 격자의 0 이 아닌 점이 있다)를 I⁻¹ 의 격자에 써서 a ∈ I⁻¹ 을 얻는다. 이 항목은 분수 아이디얼 I⁻¹ 대신 σ_d(I) 의 원소를 찾고, 부피 대신 몫환 𝒪_d/I 의 원소의 개수에 비둘기집 원리를 쓴다. Lemma 7.1.5 의 증명도 사영 ½S → V/L 이 단사가 아니라는 것에서 두 점을 얻는다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, Minkowski's theorem 절, Theorem [Minkowski] alg-NT/classgrp.tex:414–425, 증명의 개요 :431–453; The Minkowski bound 절, Theorem [Minkowski bound] :536–542; The class group is finite 절, :580–585, example :599–613, :616–622"
    checked: original
    note: "536–542행의 Theorem 은 영이 아닌 아이디얼 a 에 대하여 N(α) ≤ (4/π)^{r₂}·n!/nⁿ·√|Δ_K|·N(a) 인 0 이 아닌 α ∈ a 가 있다고 진술한다. 이 항목의 (4)는 같은 꼴을 이차 수체에서 상수 B_d 로 진술한 것이다. 580–585행은 그 상수를 M_K 로 두고, 616–622행은 이것을 N((α)·a⁻¹) ≤ M_K 로 고쳐 쓴다. 이 항목의 (5)는 분수 아이디얼 a⁻¹ 대신 σ_d(I) 와 나눔으로 같은 것을 진술한다. 599–613행의 example 은 ℚ(√−5) 에서 a = (2) 이면 α = 2 로 (α)·a⁻¹ = (1) 이고, 주 아이디얼이 아닌 q₁ = (3, 1 + √−5) 이면 α = 3 으로 (α)·q₁⁻¹ = q₂ 라고 적는다. 예시 'd = −5 에서 노름이 3 인 아이디얼의 상자'의 Q 가 이 q₁ 이다. 433행은 민코프스키 정리의 (a)를 '넓이에 대한 비둘기집'(Pigeonhole on areas)이라 적고, 443행에서 비둘기집 원리로 같은 점에 겹치는 두 점을 얻는다. 이 항목은 넓이 대신 몫환의 원소의 개수에 비둘기집 원리를 쓴다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 비둘기집 어림의 증명 단계와 상수를 다시 따졌다"
updated: 2026-12-16
---

:::statement
$\iota$, 유리수를 복소수 자리에 쓰는 약속, $\operatorname{Nm}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이고, $k$, 표준 정수 기저 $\mathcal{E}_d$와 좌표벡터 $[\alpha]_{\mathcal{E}_d}$는 [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 것이다. 아이디얼과 주 아이디얼 $\alpha\mathcal{O}_d$는 [[ideal|아이디얼]]의 것이고, 아이디얼의 노름 $[\mathcal{O}_d : I]$는 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 것, 켤레 아이디얼 $\sigma_d(I)$는 [[conjugate-ideal|켤레 아이디얼]]의 것, 두 아이디얼의 곱 $IJ$는 [[product-of-ideals|아이디얼의 곱]]의 것이다. $\mathcal{I}_d$와 관계 $\sim$는 [[ideal-class-relation|아이디얼의 동치]]의 것이고, 아이디얼 류 $[I]$는 [[ideal-class-group|아이디얼 류군]]의 것이다. 실수의 순서, 절댓값 $|x|$, 제곱근 $\sqrt{a}$는 [[order-properties-of-reals|실수의 순서의 성질]], [[absolute-value|절댓값]], [[square-root-exists|제곱근의 존재]]의 것이고, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이고, $I$는 $\{0\}$이 아닌 $\mathcal{O}_d$의 아이디얼이며, $n = [\mathcal{O}_d : I]$이다. $n$은 자연수이다.

**상수.** $d$에 대하여 두 양의 실수 $C_d$와 $B_d$를 다음과 같이 정한다. $d \equiv 2, 3 \pmod 4$이면 $C_d = 2\sqrt{|d|}$이고, $d \equiv 1 \pmod 4$이면 $C_d = 1 + \sqrt{|1 - d|}$이다. 또
$$
B_d = \begin{cases} C_d & (d < 0) \\ \sqrt{d} & (d > 0) \end{cases}
$$
로 둔다. 곧 $d < 0$이면 $B_d$는 $d \equiv 2, 3$일 때 $2\sqrt{-d}$, $d \equiv 1$일 때 $1 + \sqrt{1 - d}$이다. 기호 $B_d$와 $C_d$는 이 항목과 이 항목을 인용하는 곳에서만 이 뜻으로 쓰고, 거리공간의 공 $B_d(x, r)$와는 다른 것이다.

다음이 성립한다.

1. (상자에서 찾기) $r$이 양의 실수라 하자.
   - (i) 정수 $x$, $y$로서 $(x, y) \ne (0, 0)$이고
     $$
     x^2 \le nr, \qquad y^2 \le \frac{n}{r}
     $$
     이며 $x + y\sqrt{d} \in I$인 것이 있다. 이 원소 $x + y\sqrt{d}$는 $0$이 아니다.
   - (ii) 같은 두 부등식을 만족하고 $(x, y) \ne (0, 0)$인 정수 $x$, $y$로서, $[\alpha]_{\mathcal{E}_d} = (x, y)$인 $\alpha \in \mathcal{O}_d$가 $I$에 드는 것이 있다. 이 $\alpha$는 $0$이 아니다.
2. (일반 상수) $\alpha \in I$이고 $\alpha \ne 0$이며
   $$
   |\operatorname{Nm}_d(\alpha)| \le C_d \cdot n
   $$
   인 $\alpha$가 있다.
3. (날카로운 판) $d > 0$이면 $\alpha \in I$이고 $\alpha \ne 0$이며
   $$
   |\operatorname{Nm}_d(\alpha)| \le \sqrt{d} \cdot n
   $$
   인 $\alpha$가 있다. $d > 0$이면 $\sqrt{d} < C_d$이다. 특히 $d > 0$이고 $d \equiv 2, 3 \pmod 4$이면 $\sqrt{d}$는 $C_d = 2\sqrt{d}$의 절반이다.
4. (모아서) 모든 $d$에서 $B_d \le C_d$이고, $\alpha \in I$이며 $\alpha \ne 0$이고
   $$
   |\operatorname{Nm}_d(\alpha)| \le B_d \cdot n
   $$
   인 $\alpha$가 있다.
5. (류의 대표) $J \in \mathcal{I}_d$로서 $[\mathcal{O}_d : J] \le B_d$이고 $J \sim I$인 것이 있다. 곧 $\operatorname{Cl}_d$에서 $[J] = [I]$이다. 이 $J$는 $\sigma_d(I)\,J = \alpha\mathcal{O}_d$인 $0$이 아닌 $\alpha \in \mathcal{O}_d$가 있도록 잡을 수 있다. 따라서 $\operatorname{Cl}_d$의 모든 원소는 노름이 $B_d$ 이하인 어떤 아이디얼의 류이다.
:::

:::english
$\iota$, the convention of writing rationals in complex position, $\operatorname{Nm}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field, and $k$, the standard integral basis $\mathcal{E}_d$ and coordinate vectors $[\alpha]_{\mathcal{E}_d}$ are as in the entry on the integral basis. Ideals and principal ideals $\alpha\mathcal{O}_d$ are as in the entry on ideals; the norm $[\mathcal{O}_d : I]$ of an ideal, the conjugate ideal $\sigma_d(I)$ and the product $IJ$ of ideals are as in their respective entries. $\mathcal{I}_d$ and the relation $\sim$ are as in the entry on equivalence of ideals, and the ideal class $[I]$ is as in the entry on the ideal class group. The order of the reals, absolute values $|x|$ and square roots $\sqrt{a}$ are as in their respective entries, and the floor $\lfloor x \rfloor$ is as in the entry on the floor function.

**Setting.** $d$ is a squarefree integer different from $1$, $I$ is a nonzero ideal of $\mathcal{O}_d$, and $n = [\mathcal{O}_d : I]$; $n$ is a natural number.

**Constants.** For $d$ define two positive reals $C_d$ and $B_d$ as follows. If $d \equiv 2, 3 \pmod 4$, then $C_d = 2\sqrt{|d|}$; if $d \equiv 1 \pmod 4$, then $C_d = 1 + \sqrt{|1 - d|}$. Further,
$$
B_d = \begin{cases} C_d & (d < 0) \\ \sqrt{d} & (d > 0). \end{cases}
$$
Thus for $d < 0$, $B_d$ is $2\sqrt{-d}$ when $d \equiv 2, 3$ and $1 + \sqrt{1 - d}$ when $d \equiv 1$. The symbols $B_d$ and $C_d$ have this meaning only in this entry and where it is cited; they are different from the ball $B_d(x, r)$ of a metric space.

The following hold.

1. (Searching a box) Let $r$ be a positive real.
   - (i) There are integers $x$, $y$ with $(x, y) \ne (0, 0)$,
     $$
     x^2 \le nr, \qquad y^2 \le \frac{n}{r}
     $$
     and $x + y\sqrt{d} \in I$. This element $x + y\sqrt{d}$ is nonzero.
   - (ii) There are integers $x$, $y$ satisfying the same two inequalities with $(x, y) \ne (0, 0)$ such that the $\alpha \in \mathcal{O}_d$ with $[\alpha]_{\mathcal{E}_d} = (x, y)$ lies in $I$. This $\alpha$ is nonzero.
2. (General constant) There is $\alpha \in I$ with $\alpha \ne 0$ and
   $$
   |\operatorname{Nm}_d(\alpha)| \le C_d \cdot n.
   $$
3. (Sharp version) If $d > 0$, there is $\alpha \in I$ with $\alpha \ne 0$ and
   $$
   |\operatorname{Nm}_d(\alpha)| \le \sqrt{d} \cdot n.
   $$
   If $d > 0$ then $\sqrt{d} < C_d$; in particular, if $d > 0$ and $d \equiv 2, 3 \pmod 4$, then $\sqrt{d}$ is half of $C_d = 2\sqrt{d}$.
4. (Combined) For every $d$ we have $B_d \le C_d$, and there is $\alpha \in I$ with $\alpha \ne 0$ and
   $$
   |\operatorname{Nm}_d(\alpha)| \le B_d \cdot n.
   $$
5. (Representatives of classes) There is $J \in \mathcal{I}_d$ with $[\mathcal{O}_d : J] \le B_d$ and $J \sim I$; that is, $[J] = [I]$ in $\operatorname{Cl}_d$. This $J$ can be chosen so that $\sigma_d(I)\,J = \alpha\mathcal{O}_d$ for some nonzero $\alpha \in \mathcal{O}_d$. Hence every element of $\operatorname{Cl}_d$ is the class of some ideal of norm at most $B_d$.
:::

## 직관

몫환 $\mathcal{O}_d/I$는 원소가 $n$개입니다. 그러니 $\mathcal{O}_d$의 원소를 $n$개보다 많이 늘어놓으면 그 가운데 두 개는 $I$로 나눈 나머지가 같고, 둘의 차는 $I$에 듭니다. 늘어놓을 원소를 좌표가 작은 것들로 고르면, 그 차도 좌표가 작고 따라서 노름이 작습니다. 이것이 (1)의 비둘기집 원리입니다.

상자의 가로 $s + 1$과 세로 $t + 1$은 곱이 $n$을 넘기만 하면 되므로, 그 비율 $r$을 노름의 식에 맞춰 고릅니다. $d \equiv 2, 3$이고 $d < 0$이면 노름은 $x^2 + |d|y^2$이고, 두 항의 상한 $nr$과 $|d|\frac{n}{r}$이 같아지도록 $r = \sqrt{|d|}$로 두면 합이 $2\sqrt{|d|}\,n$이 됩니다. $d > 0$이면 노름은 $x^2 - dy^2$으로 두 항의 차이므로, 같은 $r = \sqrt{d}$에서 차의 절댓값이 큰 항 하나의 상한 $\sqrt{d}\,n$을 넘지 않습니다. 이것이 (3)이 (2)보다 날카로운 까닭입니다.

(5)는 이 원소를 아이디얼로 바꿉니다. $\sigma_d(I)$에서 노름이 작은 원소 $\alpha$를 찾으면 $\alpha\mathcal{O}_d = \sigma_d(I)\,J$로 나눈 몫 $J$의 노름은 $|\operatorname{Nm}_d(\alpha)|$를 $n$으로 나눈 것이므로 $B_d$ 이하이고, $[J]$는 $[\sigma_d(I)]$의 역원, 곧 $[I]$입니다. 노름이 $B_d$ 이하인 아이디얼은 몇 개뿐이므로, 류군의 원소도 몇 개뿐이라는 것이 여기서 나옵니다.

## 증명

:::idea
$s = \lfloor \sqrt{nr} \rfloor$, $t = \lfloor \sqrt{n/r} \rfloor$로 두면 $(s + 1)(t + 1) > n$이다. 좌표가 $\{1, \dots, s + 1\} \times \{1, \dots, t + 1\}$에 드는 원소를 $\mathcal{O}_d/I$로 보내는 함수에 비둘기집 원리를 쓰면 두 원소의 차가 $I$에 들고, 그 좌표는 절댓값이 $s$, $t$ 이하이다. 노름은 좌표의 이차식이므로 $r$을 알맞게 골라 어림한다. 류의 대표는 $\sigma_d(I)$에 이것을 쓰고 "품으면 나눈다"로 얻는다.
:::

:::hint
$\sqrt{nr}\,\sqrt{n/r} = n$이다. $d \equiv 1$이면 노름은 $x^2 + xy - ky^2$이고, $|x||y|$는 $x^2 y^2 \le n^2$에서 $n$ 이하이다.
:::

:::proof
**쓰는 사실.** 실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]]과 실수의 순서의 성질을 쓰고, 정수와 실수의 순서가 같다는 것은 그 항목의 (10)이다. 줄여서 "순서의 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 (n), "절댓값의 (n)"은 [[absolute-value|절댓값]]의 (n), "제곱근의 (n)"은 [[square-root-exists|제곱근의 존재]]의 (n)이다. 아래에서 $a \ge 0$인 실수 $a$에 대해 $a^2 = aa$로 쓰고, 절댓값의 (5)에 의해 실수 $x$에서 $|x|\,|x| = x^2$이다.

**(1)의 (i)** $r > 0$이고 $n \ge 1$이므로 $nr > 0$이고 $\frac{n}{r} > 0$이다. 정수
$$
s = \bigl\lfloor \sqrt{nr} \bigr\rfloor, \qquad t = \Bigl\lfloor \sqrt{\tfrac{n}{r}} \Bigr\rfloor
$$
를 둔다. 제곱근의 (1)에 의해 $0 \le \sqrt{nr}$이므로 [[floor-function|바닥 함수]]의 (1)의 (i)을 $m = 0$에 써서 $0 \le s$이고, 마찬가지로 $0 \le t$이다. 바닥 함수의 (1)에 의해 $\sqrt{nr} < s + 1$이고 $\sqrt{n/r} < t + 1$이다. 순서의 (11)의 (ii)와 제곱근의 (2)에 의해
$$
\begin{aligned}
n &= \sqrt{nn} = \sqrt{nr \cdot \tfrac{n}{r}} \\
&= \sqrt{nr}\,\sqrt{\tfrac{n}{r}} < (s + 1)(t + 1)
\end{aligned}
$$
이다. 첫 등식은 제곱근의 (2)의 $\sqrt{aa} = a$이다.

$A = \{1, \dots, s + 1\} \times \{1, \dots, t + 1\}$이라 하자. [[finite-set|유한집합]]의 (F2)에 의해 두 인수는 원소를 각각 $s + 1$, $t + 1$개 갖고, [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소 개수]]의 (1)에 의해 $A$는 원소를 $(s + 1)(t + 1)$개 갖는다. [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)의 (iii)에 의해 정수 $u$, $v$에 대하여 $u + v\sqrt{d} \in \mathcal{O}_d$이므로, $(u, v) \in A$에서의 값이 잉여류 $(u + v\sqrt{d}) + I$인 함수 $f : A \to \mathcal{O}_d/I$가 있다. 아이디얼의 노름의 정의에 의해 $\mathcal{O}_d/I$는 원소를 $n$개 갖고 $(s + 1)(t + 1) > n$이므로, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $(u, v) \ne (u', v')$이고 $f(u, v) = f(u', v')$인 $(u, v), (u', v') \in A$가 있다. [[quotient-ring|몫환]]의 (3)에 의해
$$
\begin{aligned}
&(u + v\sqrt{d}) - (u' + v'\sqrt{d}) \\
&\quad = x + y\sqrt{d} \in I
\end{aligned}
$$
이다. 여기서 $x = u - u'$, $y = v - v'$이고 $(x, y) \ne (0, 0)$이다. [[quadratic-field|이차 수체]]의 (2)에 의해 $x + y\sqrt{d} = 0 + 0\sqrt{d}$이면 $x = y = 0$이므로, $x + y\sqrt{d} \ne 0$이다.

$1 \le u \le s + 1$이고 $1 \le u' \le s + 1$이므로 $-s \le x \le s$이고, 절댓값의 (7)에 의해 $|x| \le s \le \sqrt{nr}$이다. $0 \le |x|$이므로 순서의 (7)의 (ii)에 의해
$$
x^2 = |x|\,|x| \le \sqrt{nr}\,\sqrt{nr} = nr
$$
이다. 같은 방법으로 $|y| \le t \le \sqrt{n/r}$이고 $y^2 \le \frac{n}{r}$이다.

**(1)의 (ii)** (i)의 증명에서 $u + v\sqrt{d}$ 대신 좌표가 $[\,\cdot\,]_{\mathcal{E}_d} = (u, v)$인 $\mathcal{O}_d$의 원소를 쓴다. [[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]의 (2)에 의해 그런 원소는 하나뿐이고 좌표는 덧셈을 지키므로, 같은 비둘기집 논법에서 얻는 두 원소의 차 $\alpha$는 $I$에 들고 $[\alpha]_{\mathcal{E}_d} = (x, y)$이다. 같은 (2)에 의해 $0$의 좌표는 $(0, 0)$뿐이므로 $\alpha \ne 0$이다. 부등식은 (i)과 같다.

**(2)** 먼저 $d \equiv 2, 3 \pmod 4$라 하자. $d \ne 0$이므로 $r = \sqrt{|d|} > 0$으로 두고 (1)의 (i)을 써서 $\alpha = x + y\sqrt{d}$를 얻는다. [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)에 의해 $\operatorname{Nm}_d(\alpha) = x^2 - dy^2$이다. $x^2 \le n\sqrt{|d|}$이고, $|d| = \sqrt{|d|}\,\sqrt{|d|}$이므로
$$
|d|\,y^2 \le |d| \cdot \frac{n}{\sqrt{|d|}} = n\sqrt{|d|}
$$
이다. [[triangle-inequality|삼각부등식]]의 (3)과 절댓값의 (4)에 의해
$$
\begin{aligned}
|\operatorname{Nm}_d(\alpha)| &\le x^2 + |d|\,y^2 \\
&\le 2\sqrt{|d|}\,n = C_d \cdot n
\end{aligned}
$$
이다.

다음으로 $d \equiv 1 \pmod 4$이고 $k = \frac{d - 1}{4}$이라 하자. $d \ne 1$이므로 $k \ne 0$이다. $r = \sqrt{|k|} > 0$으로 두고 (1)의 (ii)를 써서 $[\alpha]_{\mathcal{E}_d} = (x, y)$인 $\alpha \in I$를 얻는다. 이차 수체의 정수 기저의 (3)의 (ii)에 의해 $\operatorname{Nm}_d(\alpha) = x^2 + xy - ky^2$이다. $x^2 \le n\sqrt{|k|}$이고, 앞 경우처럼 $|k|\,y^2 \le n\sqrt{|k|}$이다. 또 순서의 (11)의 (i)에 의해 $x^2 y^2 \le nr \cdot \frac{n}{r} = n^2$이므로, $(|x||y|)(|x||y|) = x^2y^2 \le nn$에서 순서의 (7)의 (iii)에 의해 $|x||y| \le n$이다. 삼각부등식의 (5)와 절댓값의 (4)에 의해
$$
\begin{aligned}
|\operatorname{Nm}_d(\alpha)| &\le x^2 + |x||y| + |k|\,y^2 \\
&\le n\bigl(1 + 2\sqrt{|k|}\bigr)
\end{aligned}
$$
이다. 제곱근의 (2)에 의해 $2\sqrt{|k|} = \sqrt{4}\,\sqrt{|k|} = \sqrt{4|k|} = \sqrt{|d - 1|} = \sqrt{|1 - d|}$이므로 오른쪽은 $C_d \cdot n$이다.

**(3)** $d > 0$이라 하자. $r = \sqrt{d}$로 두고 (1)의 (i)을 써서 $\alpha = x + y\sqrt{d} \ne 0$을 얻는다. $x^2 \le n\sqrt{d}$이고, (2)에서처럼 $dy^2 \le n\sqrt{d}$이다. 이차 수체의 노름과 대각합의 (1)에 의해 $\operatorname{Nm}_d(\alpha) = x^2 - dy^2$이고, $0 \le x^2$, $0 \le dy^2$이므로
$$
\begin{aligned}
-n\sqrt{d} &\le -dy^2 \le x^2 - dy^2 \\
&\le x^2 \le n\sqrt{d}
\end{aligned}
$$
이다. 절댓값의 (7)에 의해 $|\operatorname{Nm}_d(\alpha)| \le \sqrt{d} \cdot n$이다.

$d > 0$이고 $d \equiv 2, 3$이면 $C_d = 2\sqrt{d}$이고 $\sqrt{d} > 0$이므로 $\sqrt{d} < C_d$이다. $d > 0$이고 $d \equiv 1$이면 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 뜻에 의해 $d \ne 1$이므로 $d \ge 5$이고 $|1 - d| = d - 1 > 0$이며,
$$
\begin{aligned}
&\bigl(1 + \sqrt{d - 1}\bigr)\bigl(1 + \sqrt{d - 1}\bigr) \\
&\quad = d + 2\sqrt{d - 1} > d = \sqrt{d}\,\sqrt{d}
\end{aligned}
$$
이므로 순서의 (7)의 (iii)에 의해 $\sqrt{d} < 1 + \sqrt{d - 1} = C_d$이다.

**(4)** $d < 0$이면 $B_d = C_d$이고 (2)이다. $d > 0$이면 $B_d = \sqrt{d}$이고 (3)이며, (3)에 의해 $B_d < C_d$이다.

**(5)** [[conjugate-ideal|켤레 아이디얼]]의 (1)과 (4)에 의해 $\sigma_d(I)$는 $\{0\}$이 아닌 아이디얼이고 $[\mathcal{O}_d : \sigma_d(I)] = n$이다. (4)를 $\sigma_d(I)$에 써서 $\alpha \in \sigma_d(I)$, $\alpha \ne 0$, $|\operatorname{Nm}_d(\alpha)| \le B_d \cdot n$인 $\alpha$를 얻는다. $\sigma_d(I)$는 아이디얼이므로 $\alpha\mathcal{O}_d \subseteq \sigma_d(I)$이고, [[cancellation-and-divisibility-of-ideals|아이디얼의 소거와 나눔]]의 (2)에 의해 $\alpha\mathcal{O}_d = \sigma_d(I)\,J$인 아이디얼 $J$가 있으며, $\alpha\mathcal{O}_d \ne \{0\}$이므로 그 (2)의 (i)에 의해 $J \ne \{0\}$, 곧 $J \in \mathcal{I}_d$이다.

노름: [[multiplicativity-of-ideal-norm|아이디얼의 노름의 곱셈성]]의 (2)와 [[ideal-norm-of-principal-ideal|주 아이디얼의 노름]]의 (1)에 의해
$$
\begin{aligned}
n\,[\mathcal{O}_d : J] &= [\mathcal{O}_d : \alpha\mathcal{O}_d] \\
&= |\operatorname{Nm}_d(\alpha)| \le B_d \cdot n
\end{aligned}
$$
이고, $n > 0$이므로 순서의 (6)의 (iv)에 의해 $[\mathcal{O}_d : J] \le B_d$이다.

류: [[ideal-class-group|아이디얼 류군]]의 (2)에 의해 $[\sigma_d(I)]\,[J] = [\alpha\mathcal{O}_d] = [\mathcal{O}_d]$이므로 $[J] = [\sigma_d(I)]^{-1}$이고, 같은 항목의 (1)에 의해 $[\sigma_d(I)] = [I]^{-1}$이므로 $[J] = [I]$이다. 같은 항목의 (3)에 의해 $J \sim I$이다. $\operatorname{Cl}_d$의 원소는 어떤 $I \in \mathcal{I}_d$에 대한 $[I]$이므로 마지막 문장이 따른다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −5 에서 노름이 3 인 아이디얼의 상자]
$d = -5$에서 [[ideal-norm-examples|아이디얼의 노름의 예]]의 $Q$ = 아이디얼 $(3, 1 + \sqrt{-5})$를 봅시다. $n = 3$이고, $\mathbb{Z}$-기저가 $3$, $1 + \sqrt{-5}$이므로 정수 $x$, $y$에 대하여 $x + y\sqrt{-5} \in Q$인 것은 정확히 $3 \mid x - y$일 때입니다. $-5 \equiv 3 \pmod 4$이므로 (2)의 증명대로 $r = \sqrt{5}$로 둡니다. $\sqrt{nr} = \sqrt{3\sqrt{5}} \approx 2.59$이므로 $s = 2$이고, $\sqrt{n/r} = \sqrt{3/\sqrt{5}} \approx 1.16$이므로 $t = 1$입니다. 상자는 $3 \times 2 = 6 > 3$칸입니다.

여섯 원소 $u + v\sqrt{-5}$($1 \le u \le 3$, $1 \le v \le 2$)의 잉여류는 $u - v$를 $3$으로 나눈 나머지로 정해지고, $(1, 1)$과 $(2, 2)$가 둘 다 나머지 $0$입니다. 그 차는 $-1 - \sqrt{-5}$이고, $\alpha = 1 + \sqrt{-5} \in Q$의 노름은 $1 + 5 = 6$입니다. $C_{-5}\,n = 2\sqrt{5} \cdot 3 \approx 13.4$ 이하입니다. $(1, 2)$와 $(3, 1)$도 같은 잉여류에 들고, 그 차 $2 - \sqrt{-5}$의 노름은 $9$입니다.
:::

:::example[d = 10 에서 날카로운 판이 주는 원소]
$d = 10$이면 $\operatorname{Nm}_{10}(2 + \sqrt{10}) = 4 - 10 = -6$은 $3$의 배수이므로 [[ideals-of-quadratic-integer-ring-are-lattices|아이디얼의 ℤ-기저]]의 (4)에 의해 표준 기저가 $(3, 2, 1)$인 아이디얼, 곧 아이디얼 $A = (3, 2 + \sqrt{10})$이 있고 그 노름은 $3$입니다. $x + y\sqrt{10} \in A$인 것은 정확히 $3 \mid x - 2y$일 때입니다.

(3)의 증명대로 $r = \sqrt{10}$으로 두면 $\sqrt{nr} = \sqrt{3\sqrt{10}} \approx 3.08$이므로 $s = 3$이고, $\sqrt{n/r} = \sqrt{3/\sqrt{10}} \approx 0.97$이므로 $t = 0$입니다. 상자의 네 원소 $u + \sqrt{10}$($1 \le u \le 4$)에서 $u - 2$를 $3$으로 나눈 나머지는 차례로 $2, 0, 1, 2$이므로 $u = 1$과 $u = 4$가 같은 잉여류에 들고, 그 차 $\alpha = 3$은 $A$의 원소입니다. $|\operatorname{Nm}_{10}(3)| = 9 \le \sqrt{10} \cdot 3 \approx 9.49$이므로 (3)의 어림에 딱 맞게 들어옵니다. (2)의 상수로는 상한이 $2\sqrt{10} \cdot 3 \approx 18.97$입니다.
:::

:::counterexample[d = −5 에서 칸이 n 개뿐인 상자]
(1)의 증명에는 칸의 수 $(s + 1)(t + 1)$가 $n$보다 커야 합니다. $d = -5$의 $P$ = 아이디얼 $(2, 1 + \sqrt{-5})$는 $n = 2$이고, $x + y\sqrt{-5} \in P$인 것은 정확히 $x - y$가 짝수일 때입니다. 칸이 $2$개인 상자 $\{1, 2\} \times \{1\}$의 두 원소 $1 + \sqrt{-5}$와 $2 + \sqrt{-5}$는 $x - y$가 각각 $0$, $1$이므로 서로 다른 잉여류에 들고, 그 차 $1$은 $P$에 들지 않습니다. 칸이 $n$개이면 두 원소가 같은 잉여류에 든다는 보장이 없습니다.
:::

## 확인 질문

:::check[d ≡ 2, 3 이고 d < 0 일 때 r = 1 로 두면 (1)에서 어떤 상수를 얻는가?]
$x^2 \le n$, $y^2 \le n$이므로 $\operatorname{Nm}_d(\alpha) = x^2 + |d|y^2 \le (1 + |d|)n$입니다. $\bigl(\sqrt{|d|} - 1\bigr)^2 \ge 0$에서 $2\sqrt{|d|} \le 1 + |d|$이므로 $r = \sqrt{|d|}$의 상수 $2\sqrt{|d|}$보다 나쁘거나 같습니다. $d = -5$에서는 $6$과 $2\sqrt{5} \approx 4.47$입니다. 같아지는 것은 $|d| = 1$, 곧 $d = -1$일 때뿐입니다.
:::

:::check[d = −1 이면 (5)의 J 의 노름은 무엇일 수 있는가?]
$-1 \equiv 3 \pmod 4$이고 $d < 0$이므로 $B_{-1} = 2\sqrt{1} = 2$입니다. 아이디얼의 노름은 자연수이므로 $[\mathcal{O}_{-1} : J]$는 $1$이나 $2$입니다. 노름이 $1$인 아이디얼은 [[norm-of-an-ideal-in-quadratic-ring|아이디얼의 노름]]의 (3)의 (iii)에 의해 $\mathcal{O}_{-1}$ 하나뿐입니다.
:::
