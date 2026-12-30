---
title: 닫힌 점과 고정점
title_en: "Closure Points and Fixed Points"
aliases: [닫힌 점, 정규함수의 고정점, closure point, fixed points of normal functions]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "비가산인 정칙 정렬집합 위의 함수에 대하여, 앞의 원소들로 계산한 값이 늘 앞에 머무는 자리들이 닫힌 비유계 집합임을 증명한다. 이로부터 정규함수의 고정점 전체와 여러 정규함수에 공통인 고정점 전체가 닫힌 비유계 집합임을 얻는다."
requires: [closed-unbounded-set, normal-functions-on-well-ordered-sets, regular-and-singular-cardinals, well-ordered-set, number-of-functions, sums-and-finite-sequences-of-infinite-cardinals, intersections-of-closed-unbounded-sets, laws-of-ordinal-addition]
sources:
  - ref: mathlib4-set-theory
    loc: "IsNormal.isClub_fixedPoints, SetTheory/Cardinal/Cofinality/Club.lean:240; IsNormal.iSup_iterate_mem_fixedPoints, Order/IsNormal.lean:153; not_bddAbove_fp_family, not_bddAbove_fp, add_eq_right_iff_mul_omega0_le, SetTheory/Ordinal/FixedPoint.lean:120, 319, 386; IsPrincipal, isCofinal_setOfPred_isPrincipal, isPrincipal_add_omega0, isPrincipal_add_iff_zero_or_omega0_opow, SetTheory/Ordinal/Principal.lean:57, 119, 202, 234"
    checked: original
    note: "출처는 정규함수의 고정점 전체가 닫힌 비유계 집합임을, 함수를 되풀이한 열의 상한이 고정점이라는 것으로 증명한다. (3)에 대응한다. 여기서는 닫힌 점을 거쳐 증명했다. FixedPoint.lean 의 앞의 두 정리는 모든 서수의 모임에서 정규함수의 족에 공통인 고정점과 정규함수 하나의 고정점이 위로 유계가 아니라는 것으로, (4)와 (3)의 비유계 부분에 대응한다. Principal.lean 은 이항연산에 닫힌 서수를 IsPrincipal 로 정하고 그런 서수가 끝없이 있음을 보인다. (1)의 n = 2 인 경우의 비유계 부분이 이것이다. 예시 '$\\omega + \\alpha = \\alpha$인 서수'는 add_eq_right_iff_mul_omega0_le 와, 예시 '덧셈에 닫힌 자리'는 isPrincipal_add_omega0, isPrincipal_add_iff_zero_or_omega0_opow 와 같은 대상이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
닫힌 비유계 집합은 [[closed-unbounded-set|닫힌 비유계 집합]]의 것이고, 정규함수는 [[normal-functions-on-well-ordered-sets|정규함수]], 정칙 정렬집합은 [[regular-and-singular-cardinals|정칙과 특이]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다. $n$이 자연수일 때 $W^{\{1, \dots, n\}}$은 $\{1, \dots, n\}$에서 $W$로의 함수 전체의 집합이고([[number-of-functions|함수의 개수]]), 그 원소를 $u = (u_1, \dots, u_n)$으로 쓴다. $(W, \preceq)$는 비가산인 정칙 정렬집합이다.

$f : W^{\{1, \dots, n\}} \to W$가 함수일 때 $w \in W$가 $f$의 **닫힌 점**(closure point)인 것은 정확히 $u_1 \prec w, \dots, u_n \prec w$인 모든 $u$에 대하여 $f(u) \prec w$일 때이다. $f$의 닫힌 점 전체의 집합을 $\operatorname{Cl}(f)$로 쓴다. $n = 1$이면 $f$를 $W$에서 $W$로의 함수로 보고, 이때
$$
\begin{aligned}
\operatorname{Cl}(f) = \{&w \in W : \\
&x \prec w \text{인 모든 } x \text{에서} \\
&f(x) \prec w\}
\end{aligned}
$$
이다. $F : W \to W$가 함수일 때 $\operatorname{Fix}(F) = \{w \in W : F(w) = w\}$로 쓴다. 다음이 성립한다.

1. (닫힌 점) $n$이 자연수이고 $f : W^{\{1, \dots, n\}} \to W$가 함수이면 $\operatorname{Cl}(f)$는 닫힌 비유계 집합이고 $\min W \in \operatorname{Cl}(f)$이다.
2. (여러 함수의 닫힌 점) $I$가 정렬할 수 있는 집합이고 $|I| < |W|$이며, $i \in I$마다 자연수 $n_i$와 함수 $f_i : W^{\{1, \dots, n_i\}} \to W$를 주는 함수가 있다고 하자. 그러면 모든 $f_i$에 공통인 닫힌 점 전체의 집합 $\bigcap_{i \in I} \operatorname{Cl}(f_i)$는 닫힌 비유계 집합이다.
3. (정규함수의 고정점) $F : W \to W$가 정규함수이면 $\operatorname{Fix}(F)$는 닫힌 비유계 집합이다. 또 $w$가 $W$의 극한 원소이면 $F(w) = w$인 것은 정확히 $w \in \operatorname{Cl}(F)$일 때이다.
4. (여러 정규함수의 고정점) $I$가 정렬할 수 있는 집합이고 $|I| < |W|$이며, $i \in I$마다 정규함수 $F_i : W \to W$를 주는 함수가 있으면, $\bigcap_{i \in I} \operatorname{Fix}(F_i)$는 닫힌 비유계 집합이다.
:::

:::english
Closed unbounded sets, normal functions, regular well-ordered sets and well-orderability are as in the earlier entries. For a natural number $n$, $W^{\{1, \dots, n\}}$ is the set of all functions from $\{1, \dots, n\}$ to $W$, and its elements are written $u = (u_1, \dots, u_n)$. $(W, \preceq)$ is an uncountable regular well-ordered set.

For a function $f : W^{\{1, \dots, n\}} \to W$, an element $w \in W$ is a **closure point** of $f$ if and only if $f(u) \prec w$ for every $u$ with $u_1 \prec w, \dots, u_n \prec w$. The set of all closure points of $f$ is written $\operatorname{Cl}(f)$. For $n = 1$ we regard $f$ as a function from $W$ to $W$, and then
$$
\begin{aligned}
\operatorname{Cl}(f) = \{&w \in W : \\
&f(x) \prec w \text{ for} \\
&\text{all } x \prec w\}.
\end{aligned}
$$
For a function $F : W \to W$ we write $\operatorname{Fix}(F) = \{w \in W : F(w) = w\}$. The following hold.

1. (Closure points) If $n$ is a natural number and $f : W^{\{1, \dots, n\}} \to W$ is a function, then $\operatorname{Cl}(f)$ is a closed unbounded set and $\min W \in \operatorname{Cl}(f)$.
2. (Closure points of several functions) Let $I$ be a well-orderable set with $|I| < |W|$, and suppose there is a function giving for each $i \in I$ a natural number $n_i$ and a function $f_i : W^{\{1, \dots, n_i\}} \to W$. Then the set $\bigcap_{i \in I} \operatorname{Cl}(f_i)$ of common closure points of all $f_i$ is a closed unbounded set.
3. (Fixed points of a normal function) If $F : W \to W$ is a normal function, then $\operatorname{Fix}(F)$ is a closed unbounded set. Moreover, if $w$ is a limit element of $W$, then $F(w) = w$ if and only if $w \in \operatorname{Cl}(F)$.
4. (Fixed points of several normal functions) If $I$ is a well-orderable set with $|I| < |W|$ and there is a function giving for each $i \in I$ a normal function $F_i : W \to W$, then $\bigcap_{i \in I} \operatorname{Fix}(F_i)$ is a closed unbounded set.
:::

## 직관

자리 $w$ 앞에 있는 것들만으로 함수 $f$를 계산했을 때 결과도 늘 $w$ 앞에 있으면, $w$ 앞의 마디는 $f$에 대하여 스스로 닫힌 작은 세계입니다. (1)은 그런 자리가 끝없이 있고 상한을 잡아도 유지된다는 말입니다. 함수가 아무리 빨리 커져도 줄이 충분히 길면 따라잡는 자리가 있습니다. 앞에서 증명한 되풀이가 바로 그 일을 합니다.

정규함수에서는 닫힌 자리가 고정점이 됩니다. $w$ 앞에서 나온 값이 모두 $w$ 앞에 있으면 그 상한인 $F(w)$도 $w$를 넘지 못합니다. 한편 정규함수의 값은 자기 자리보다 앞설 수 없습니다. 그래서 $F(w) = w$입니다. 처음에는 $F$가 훨씬 앞서가는 것처럼 보여도 끝없이 자주 제자리와 만납니다.

## 증명

:::idea
변수가 여럿인 함수는 $x$ 이하의 원소들로 계산한 값의 상한 $g(x)$를 잡아 변수가 하나인 경우로 돌립니다.
:::

:::proof
"닫힘 (n)"은 [[closed-unbounded-set|닫힌 비유계 집합]], "정규 (n)"은 [[normal-functions-on-well-ordered-sets|정규함수]]의 번호이다.

**1의 증명.** $n \ge 1$이고 $\min W$보다 작은 원소가 없으므로 $\min W \in \operatorname{Cl}(f)$이다.

$A \subseteq \operatorname{Cl}(f)$가 공집합이 아니고 위로 유계라 하고 $s = \sup A$라 하자. $u_1 \prec s, \dots, u_n \prec s$이면 $u_1, \dots, u_n$ 가운데 가장 큰 것을 $x$라 할 때 $x \prec s$이므로 $x \prec a$인 $a \in A$가 있다. $a$가 닫힌 점이므로 $f(u) \prec a \preceq s$이다. 따라서 $s \in \operatorname{Cl}(f)$이고 $\operatorname{Cl}(f)$는 닫혀 있다.

$x \in W$라 하고 $T_x = (W_{\preceq x})^{\{1, \dots, n\}}$라 하자. $W_{\preceq x}$가 유한집합이면 $T_x$도 유한집합이고([[number-of-functions|함수의 개수]]), $W_{\preceq x}$가 무한집합이면 [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (6)에 의해 $|T_x| = |W_{\preceq x}|$이다. 두 경우 모두 $T_x$를 정렬할 수 있고, 닫힘 (1)의 (i)과 $W$가 무한집합이라는 것에 의해 $|T_x| < |W|$이다. 닫힘 (1)의 (ii)에 의해 $g(x) = \sup \{f(u) : u \in T_x\}$가 $W$에 있다.

$w \in W$라 하자. 닫힘 (2)에 의해 $w \prec s$이고 $x \prec s$인 모든 $x$에서 $g(x) \prec s$인 $s \in W$가 있다. $u_1 \prec s, \dots, u_n \prec s$이면 그 가운데 가장 큰 것을 $x$라 할 때 $u \in T_x$이므로 $f(u) \preceq g(x) \prec s$이다. 따라서 $s \in \operatorname{Cl}(f)$이고 $\operatorname{Cl}(f)$는 비유계이다.

**2의 증명.** $i \in I$에 $\operatorname{Cl}(f_i)$를 대응시키는 함수에 [[intersections-of-closed-unbounded-sets|닫힌 비유계 집합의 교집합]]의 (1)을 쓴다. 값이 닫힌 비유계 집합이라는 것은 (1)이다.

**3의 증명.** 둘째 문장부터 보인다. $w$를 극한 원소라 하자. $F(w) = w$이고 $x \prec w$이면 $F(x) \prec F(w) = w$이므로 $w \in \operatorname{Cl}(F)$이다. 거꾸로 $w \in \operatorname{Cl}(F)$이면 $w$는 $F(W_{\prec w})$의 상계이고 $F(w)$는 그 상한이므로 $F(w) \preceq w$이다. 정규 (5)에 의해 $w \preceq F(w)$이므로 $F(w) = w$이다.

$A \subseteq \operatorname{Fix}(F)$가 공집합이 아니고 위로 유계이면 정규 (2)에 의해 $F(\sup A) = \sup F(A) = \sup A$이다. 따라서 $\operatorname{Fix}(F)$는 닫혀 있다. $w \in W$이면 닫힘 (2)에 $n = F$를 넣어 $w \prec s$이고 $s \in \operatorname{Cl}(F)$인 극한 원소 $s$를 얻고, 둘째 문장에 의해 $F(s) = s$이다. 따라서 $\operatorname{Fix}(F)$는 비유계이다.

**4의 증명.** $i \in I$에 $\operatorname{Fix}(F_i)$를 대응시키는 함수에 [[intersections-of-closed-unbounded-sets|닫힌 비유계 집합의 교집합]]의 (1)을 쓴다. 값이 닫힌 비유계 집합이라는 것은 (3)이다.
:::

## 예시와 반례

:::example[$\omega + \alpha = \alpha$인 서수]
$H(\mathbb{N})$에서 $F(\alpha) = \omega + \alpha$는 [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (5)에 의해 정규함수입니다. $\omega \cdot \omega \preceq \alpha$이면 같은 항목의 (4)에 의해 $\alpha = \omega \cdot \omega + \gamma$로 적을 수 있고, $\omega + \omega \cdot \omega = \omega(1 + \omega) = \omega \cdot \omega$이므로 $\omega + \alpha = \alpha$입니다. $\alpha \prec \omega \cdot \omega$이면 $\alpha = \omega \cdot m + k$($m$, $k$는 유한)이고 $\omega + \alpha = \omega(1 + m) + k \ne \alpha$입니다. 따라서 $\operatorname{Fix}(F) = \{\alpha : \omega \cdot \omega \preceq \alpha\}$입니다.
:::

:::example[덧셈에 닫힌 자리]
$\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$, $f(\alpha, \beta) = \alpha + \beta$라 합시다. (1)에 의해 $\alpha, \beta \prec \delta$이면 $\alpha + \beta \prec \delta$인 $\delta$가 끝없이 있습니다. $\delta = \omega$가 그런 것이고 $\delta = \omega \cdot 2$는 아닙니다. $\omega \prec \omega \cdot 2$이지만 $\omega + \omega = \omega \cdot 2$이기 때문입니다.
:::

:::counterexample[자연수에서]
$W = (\mathbb{N}, \le)$은 정칙이지만 가산입니다. $F(n) = 2n$은 $\mathbb{N}$에서 $\mathbb{N}$으로의 엄격하게 순서를 지키는 함수이고 $\mathbb{N}$에는 극한 원소가 없으므로 정규함수입니다. $2n = n$인 자연수 $n$이 없으므로 고정점이 없습니다. 닫힌 점은 $1$뿐입니다. $w \ge 2$이면 $2(w - 1) \ge w$이기 때문입니다.
:::

:::counterexample[정규함수가 아니면]
$F(x) = x^{+}$는 $W$에서 엄격하게 순서를 지키지만 고정점이 없습니다. 극한 원소 $a$에서 앞의 값들의 상한은 $a$인데 $F(a) = a^{+}$이므로 정규함수가 아닙니다. 닫힌 점은 (1)에 의해 끝없이 있습니다. 실제로 $\min W$와 극한 원소들입니다.
:::

## 확인 질문

:::check[극한 원소가 아닌 $w$에서도 $w \in \operatorname{Cl}(F)$이면 $F(w) = w$인가?]
아닐 수 있습니다. $\min W$는 언제나 $\operatorname{Cl}(F)$에 속하지만 $F(\min W)$는 $\min W$가 아닐 수 있습니다. 위의 $F(\alpha) = \omega + \alpha$에서 $F(0) = \omega$입니다.
:::

:::check[두 정규함수 $F$, $G : W \to W$에 공통인 고정점이 있는가?]
있습니다. $I$를 원소 둘인 집합으로 두고 (4)를 쓰면 공통인 고정점 전체가 닫힌 비유계 집합입니다. 그 원소 $w$에서는 $F(G(w)) = w$이기도 합니다.
:::
