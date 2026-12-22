---
title: 자유군
title_en: Free Group
aliases: [집합 위의 자유군, 자유군의 구성, 줄인 낱말의 군, 줄인 꼴, free group, free group on a set, reduced form]
kind: definition
field: group-theory
msc: ["20E05"]
level: undergrad
summary: 집합 S 위의 줄인 낱말 전체에, 두 낱말을 이어 붙인 뒤 줄이는 곱을 주면 군이 된다. 이것이 S 위의 자유군 F(S) 이다. F(S) 의 원소는 S 의 원소와 그 역원의 곱으로 쓰는 줄인 꼴을 정확히 하나씩 갖고, S 의 부분집합 위의 자유군은 F(S) 의 부분군이다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, image-and-preimage, even-and-odd, countably-infinite-set, operations-on-countable-sets, string-of-symbols, strings-over-countable-alphabet-are-countable, monoid, free-monoid, group, power-in-a-group, subgroup, order-of-an-element, cyclic-subgroup, classification-of-cyclic-groups, number-groups, group-isomorphism, finite-product-in-a-group, subgroup-generated-by-a-subset, word-and-reduced-word]
sources:
  - ref: macdonald-modern-algebra
    loc: "Free Groups 절, Definition 'Free Group' (def-free-group) 과 그 뒤의 예, source/main.ptx:6445–6465"
    checked: original
    note: "출처는 A ∪ A⁻¹ 의 기호로 쓴 유한 낱말 전체에서, 이웃한 역글자 쌍을 지워 얻는 낱말을 같은 것으로 보고 이어 붙이기를 곱으로 한다. 군이 되는 것은 정의 안에서 말로만 적는다. 원소가 하나인 집합 위의 자유군이 무한 순환군이라는 예가 있다((9)의 (ii)). 이 항목은 줄인 낱말만 원소로 삼고 곱을 줄이기로 정한다."
  - ref: mathlib4-free-groups
    loc: "FreeGroup/Basic.lean:427–458 (FreeGroup), 505–515 (곱), 557–566 (역원), 588–596 (군), 604–609 (of), 638–648 (of_injective, mk_eq_inv_of), 723–730 (closure_range_of), 921–966 (원소가 하나인 경우); FreeGroup/Reduce.lean:191–260 (toWord 와 그 성질), 407–423 (eq_of_commute_of_of 와 그 뒤의 두 정리), 432–477 (norm)"
    checked: original
    note: "출처는 자유군을 낱말의 목록을 한 번 지우는 관계로 나눈 몫으로 정의하고, 원소마다 줄인 낱말을 주는 함수 toWord 를 따로 만든다. toWord_mul 은 두 원소의 곱의 줄인 낱말이 이어 붙인 것을 줄인 것이라는 식이고, 이 항목은 그것을 곱의 정의로 삼는다. 줄인 낱말의 길이는 출처에서 norm 이고 norm_inv_eq, norm_eq_zero, norm_mul_le 가 (5)의 (i)과 (ii)의 앞부분, norm_of_zpow 가 (3)의 (iii)의 길이이다. eq_of_commute_of_of 와 isMulCommutative_iff_subsingleton(원소가 하나 이하인 것과 곱이 교환법칙을 만족하는 것이 같다)은 예시 '서로 다른 두 원소는 교환되지 않는다'와 겹친다."
  - ref: kapovich-myasnikov-stallings-foldings
    loc: "3절 첫머리, p. 5–6"
    checked: original
    note: "출처는 유한집합 X 에 대해 줄인 낱말 전체에 '이어 붙이고 줄이기'의 곱을 주어 F(X) 를 정의하며, 이 항목과 같은 구성이다. 군이 된다는 것은 'not quite trivial' 이라 적고 다른 문헌을 인용한다. 원소의 줄인 낱말의 길이에 기호를 준다."
  - ref: niu-finitely-generated-free-groups
    loc: "Appendix A, Definition 1, Theorem 7, p. 8"
    checked: original
    note: "출처는 공집합이 아닌 S 에서 항등원을 나타내는 기호 e 를 따로 두고 줄인 낱말 전체 F(S) 를 정의하며, 군이 된다는 것을 증명 없이 적는다. 이 항목은 S 가 공집합인 경우를 허락하고 항등원은 빈 낱말이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$S$를 집합이라 하자. 글자, 낱말, 역낱말 $\operatorname{inv}(w)$, 줄인 낱말, 줄이기 $\rho$, "나온다"는 [[word-and-reduced-word|낱말과 줄인 낱말]]의 것이고, $\operatorname{len}$, $\varepsilon$, $\langle a_1, \dots, a_n \rangle$, $\frown$은 [[string-of-symbols|기호열]]의 것이다. 거듭제곱은 [[power-in-a-group|군의 거듭제곱]]의 것이고, 열의 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이며, $\langle X \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 것이다.

$S$ 위의 줄인 낱말 전체의 집합을 $F(S)$로 쓴다. $g, h \in F(S)$의 **곱**을
$$
g \cdot h = \rho(g \frown h)
$$
로 정하고 $gh$로 줄여 쓴다. [[word-and-reduced-word|낱말과 줄인 낱말]]의 (3)에 의해 이것은 $F(S)$ 위의 이항연산이다. 아래 (1)에 의해 $(F(S), \cdot)$는 [[group|군]]이고, 이 군을 $S$ 위의 **자유군**(free group on $S$)이라 한다. $gh$는 늘 이 곱이고, 낱말을 이어 붙인 것은 줄여 쓰지 않고 $g \frown h$로 쓴다.

$s \in S$에서의 값이 $\langle (s, 1) \rangle$인 함수를 $\kappa_S : S \to F(S)$로 쓴다. 뜻이 분명하면 $F(S)$의 원소 $\kappa_S(s)$를 $s$로 줄여 쓴다. 이때 $s^{-1}$과 $s^k$는 $\kappa_S(s)$의 역원과 거듭제곱이다.

다음이 성립한다.

1. (군) $(F(S), \cdot)$는 군이다. 항등원은 $\varepsilon$이고 $g \in F(S)$의 역원은 $\operatorname{inv}(g)$이다.
2. ($S$의 원소의 자리) $\kappa_S$는 단사이고, $s \in S$에 대하여 $\kappa_S(s)^{-1} = \langle (s, -1) \rangle$이다.
3. (줄인 꼴)
   - (i) $n \ge 0$이고 $(s_1, \delta_1), \dots, (s_n, \delta_n)$이 글자이면 $\rho(\langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle) = s_1^{\delta_1} \cdots s_n^{\delta_n}$이다. 오른쪽은 $F(S)$에서의 열의 곱이다.
   - (ii) 모든 $g \in F(S)$에 대하여, 다음을 만족하는 정수 $n \ge 0$과 글자의 열 $(s_1, \delta_1), \dots, (s_n, \delta_n)$이 정확히 하나 있다.
     $$
     \begin{gathered}
     g = s_1^{\delta_1} \cdots s_n^{\delta_n}, \\
     s_i = s_{i+1} \text{이면 } \delta_i = \delta_{i+1} \\
     (1 \le i \le n - 1)
     \end{gathered}
     $$
     그것은 $g = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$로 정해지고 $n = \operatorname{len}(g)$이다. 이 식을 $g$의 **줄인 꼴**(reduced form)이라 한다. 특히 $n \ge 1$인 줄인 꼴의 곱은 항등원이 아니다.
   - (iii) $s \in S$이고 $k$가 정수이면, $k \ge 0$일 때 $s^k$는 모든 글자가 $(s, 1)$인 길이 $k$인 낱말이고, $k < 0$일 때 $s^k$는 모든 글자가 $(s, -1)$인 길이 $-k$인 낱말이다. 따라서 $s$의 [[order-of-an-element|위수]]는 무한하다.
4. (생성) $\kappa_S(S)$는 $F(S)$를 생성한다. 또 $\rho$는 [[free-monoid|자유 모노이드]] $((S^{\pm})^*, \frown)$에서 $F(S)$로의 전사인 [[monoid|모노이드 준동형]]이다. 곧 모든 낱말 $w$, $v$에서 $\rho(w \frown v) = \rho(w)\rho(v)$이고 $\rho(\varepsilon) = \varepsilon$이다.
5. (길이) $g, h \in F(S)$라 하자.
   - (i) $\operatorname{len}(g) = 0$인 것은 정확히 $g = \varepsilon$일 때이고, $\operatorname{len}(g^{-1}) = \operatorname{len}(g)$이다.
   - (ii) $\operatorname{len}(gh) \le \operatorname{len}(g) + \operatorname{len}(h)$이고 두 쪽의 차는 짝수이다. 등호가 성립하는 것은 정확히 $g \frown h$가 줄인 낱말일 때이고, 그때 $gh = g \frown h$이다.
   - (iii) $g_1, z, h_1 \in F(S)$로서 $g = g_1 \frown z$, $h = z^{-1} \frown h_1$, $gh = g_1 \frown h_1$인 것이 정확히 하나씩 있다.
6. (부분집합 위의 자유군) $S' \subseteq S$이면 $F(S')$은 $F(S)$의 부분군이고, 부분군으로서의 곱은 자유군 $F(S')$의 곱과 같다. $F(S') = \langle \kappa_S(S') \rangle$이고, 이것은 $F(S)$의 원소 가운데 나오는 원소가 모두 $S'$에 속하는 것 전체이다. $S'' \subseteq S$이면 $F(S') \cap F(S'') = F(S' \cap S'')$이다.
7. (유한 부분집합) $E$가 $F(S)$의 유한 부분집합이면 $E \subseteq F(S_0)$인 유한집합 $S_0 \subseteq S$가 있다.
8. (가산) $S$가 [[countably-infinite-set|가산집합]]이면 $F(S)$는 가산집합이다. $S \ne \emptyset$이면 $F(S)$는 무한집합이다.
9. (원소가 하나 이하)
   - (i) $F(\emptyset) = \{\varepsilon\}$이다.
   - (ii) $S = \{s\}$이면 $F(S) = \{s^k : k \in \mathbb{Z}\}$이고, $k$에서의 값이 $s^k$인 함수 $\mathbb{Z} \to F(S)$는 $(\mathbb{Z}, +)$에서 $F(S)$로의 동형사상이다.
:::

:::english
Let $S$ be a set. Letters, words, the inverse word $\operatorname{inv}(w)$, reduced words, the reduction $\rho$ and "occurs" are as in the entry on words and reduced words. Let $F(S)$ be the set of reduced words over $S$. The **product** of $g, h \in F(S)$ is $g \cdot h = \rho(g \frown h)$, abbreviated $gh$; it is a binary operation on $F(S)$. By (1) below, $(F(S), \cdot)$ is a group, called the **free group** on $S$. The product is always written $gh$, and concatenation is always written $g \frown h$.

Let $\kappa_S : S \to F(S)$ be the function whose value at $s$ is $\langle (s, 1) \rangle$. When the meaning is clear, the element $\kappa_S(s)$ of $F(S)$ is abbreviated to $s$; then $s^{-1}$ and $s^k$ are the inverse and the powers of $\kappa_S(s)$.

The following hold.

(1) $(F(S), \cdot)$ is a group with identity $\varepsilon$, and the inverse of $g \in F(S)$ is $\operatorname{inv}(g)$.

(2) $\kappa_S$ is injective, and $\kappa_S(s)^{-1} = \langle (s, -1) \rangle$ for $s \in S$.

(3) (i) If $n \ge 0$ and $(s_1, \delta_1), \dots, (s_n, \delta_n)$ are letters, then $\rho(\langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle) = s_1^{\delta_1} \cdots s_n^{\delta_n}$, the product of the sequence in $F(S)$. (ii) For every $g \in F(S)$ there are exactly one integer $n \ge 0$ and one sequence of letters $(s_1, \delta_1), \dots, (s_n, \delta_n)$ such that $g = s_1^{\delta_1} \cdots s_n^{\delta_n}$ and $\delta_i = \delta_{i+1}$ whenever $1 \le i \le n - 1$ and $s_i = s_{i+1}$. They are given by $g = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$, and $n = \operatorname{len}(g)$. This expression is the **reduced form** of $g$. In particular, a product in reduced form with $n \ge 1$ is not the identity. (iii) Let $s \in S$ and let $k$ be an integer. If $k \ge 0$, then $s^k$ is the word of length $k$ all of whose letters are $(s, 1)$; if $k < 0$, it is the word of length $-k$ all of whose letters are $(s, -1)$. Hence $s$ has infinite order.

(4) $\kappa_S(S)$ generates $F(S)$. Moreover $\rho$ is a surjective monoid homomorphism from the free monoid $((S^{\pm})^*, \frown)$ to $F(S)$: $\rho(w \frown v) = \rho(w)\rho(v)$ for all words $w$, $v$, and $\rho(\varepsilon) = \varepsilon$.

(5) Let $g, h \in F(S)$. (i) $\operatorname{len}(g) = 0$ if and only if $g = \varepsilon$, and $\operatorname{len}(g^{-1}) = \operatorname{len}(g)$. (ii) $\operatorname{len}(gh) \le \operatorname{len}(g) + \operatorname{len}(h)$, and the difference of the two sides is even. Equality holds if and only if $g \frown h$ is reduced, and then $gh = g \frown h$. (iii) There are exactly one $g_1$, one $z$ and one $h_1$ in $F(S)$ with $g = g_1 \frown z$, $h = z^{-1} \frown h_1$ and $gh = g_1 \frown h_1$.

(6) If $S' \subseteq S$, then $F(S')$ is a subgroup of $F(S)$, and its product as a subgroup is the product of the free group $F(S')$. Moreover $F(S') = \langle \kappa_S(S') \rangle$, and this is the set of elements of $F(S)$ in which only elements of $S'$ occur. If $S'' \subseteq S$, then $F(S') \cap F(S'') = F(S' \cap S'')$.

(7) If $E$ is a finite subset of $F(S)$, there is a finite set $S_0 \subseteq S$ with $E \subseteq F(S_0)$.

(8) If $S$ is countable, then $F(S)$ is countable. If $S \ne \emptyset$, then $F(S)$ is infinite.

(9) (i) $F(\emptyset) = \{\varepsilon\}$. (ii) If $S = \{s\}$, then $F(S) = \{s^k : k \in \mathbb{Z}\}$, and the function $\mathbb{Z} \to F(S)$ whose value at $k$ is $s^k$ is an isomorphism from $(\mathbb{Z}, +)$ to $F(S)$.
:::

## 직관

군의 원소 몇 개를 곱하고 역원을 취하며 계산할 때, 군이면 늘 성립하는 등식이 있습니다. $xx^{-1} = e$ 같은 것입니다. 그 밖의 등식, 예컨대 $xy = yx$나 $x^5 = e$는 특별한 군에서만 성립합니다. 자유군은 $S$의 원소들 사이에 군이면 늘 성립하는 등식 말고는 아무 등식도 두지 않은 군입니다. 그래서 $xx^{-1}$을 지우는 것만으로 두 식이 같은지를 가릴 수 있고, 그 일을 끝까지 한 결과가 줄인 낱말입니다.

곱은 두 쪽지를 이어 붙인 다음 맞닿은 곳에서부터 지우는 것입니다. (5)의 (iii)이 그 모습입니다. $g$의 뒷부분 $z$와 $h$의 앞부분 $z^{-1}$이 통째로 사라지고 나머지는 그대로 이어집니다.

이 곱에서 가장 조심할 곳은 결합법칙입니다. $(gh)k$는 앞의 두 낱말부터, $g(hk)$는 뒤의 두 낱말부터 지웁니다. 지우는 차례가 결과를 바꾸지 않는다는 앞 항목의 (4)와 (5)가 두 결과를 이어 줍니다.

## 성질의 증명

:::proof
"낱말의 ($n$)"은 [[word-and-reduced-word|낱말과 줄인 낱말]]의 번호이다.

**(1)의 증명.** $g, h, k \in F(S)$라 하자. 낱말의 (4)와 (5)에 의해
$$
\begin{aligned}
(gh)k &= \rho(\rho(g \frown h) \frown k) \\
&= \rho(g \frown h \frown k) \\
&= \rho(g \frown \rho(h \frown k)) \\
&= g(hk)
\end{aligned}
$$
이다. $\varepsilon$은 줄인 낱말이고, 낱말의 (3)에 의해 $\varepsilon g = \rho(g) = g$, $g \varepsilon = \rho(g) = g$이다. $\operatorname{inv}(g)$는 낱말의 (1)의 (iv)에 의해 줄인 낱말이고, 낱말의 (7)에 의해 $g \operatorname{inv}(g) = \varepsilon$, $\operatorname{inv}(g) g = \varepsilon$이다.

**(2)의 증명.** 길이가 $1$인 낱말은 줄인 낱말이므로 $\kappa_S(s) \in F(S)$이다. $\langle (s, 1) \rangle = \langle (t, 1) \rangle$이면 [[string-of-symbols|기호열]]의 (2)에 의해 $s = t$이다. 역원은 (1)에 의해 $\operatorname{inv}(\langle (s, 1) \rangle) = \langle (s, -1) \rangle$이다.

**(4)의 증명.** 낱말의 (5)의 둘째 식이 $\rho(w \frown v) = \rho(\rho(w) \frown \rho(v)) = \rho(w)\rho(v)$이다. $\rho(\varepsilon) = \varepsilon$은 $F(S)$의 항등원이고, $g \in F(S)$이면 $\rho(g) = g$이므로 $\rho$는 전사이다. 생성한다는 것은 아래 (3)의 (i)에서 나온다. $g \in F(S)$가 $g = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$이면 $g = \rho(g) = s_1^{\delta_1} \cdots s_n^{\delta_n}$이고, 이것은 $\kappa_S(S)$의 원소와 역원으로 된 열의 곱이기 때문이다.

**(3)의 증명.** (i) (2)와 [[power-in-a-group|군의 거듭제곱]]의 (1)에 의해, $\delta \in \{1, -1\}$이면 $s^\delta = \langle (s, \delta) \rangle$이다. $n$에 대한 귀납법으로 보인다. $n = 0$이면 두 쪽 모두 $\varepsilon$이다. $n$에서 성립한다고 하고 $w = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$이라 하면, 방금 보인 $\rho$의 성질과 [[finite-product-in-a-group|군의 유한 곱]]의 (2)에 의해
$$
\begin{aligned}
&\rho(w \frown \langle (s_{n+1}, \delta_{n+1}) \rangle) \\
&\quad = \rho(w)\, s_{n+1}^{\delta_{n+1}} \\
&\quad = s_1^{\delta_1} \cdots s_{n+1}^{\delta_{n+1}}
\end{aligned}
$$
이다(길이가 $1$인 낱말의 $\rho$는 자기 자신이다).

(ii) $\{1, -1\}$의 원소 $\delta$, $\delta'$에 대하여 $\delta' = -\delta$인 것은 정확히 $\delta \ne \delta'$일 때이다. 그래서 둘째 조건은 낱말 $w = \langle (s_1, \delta_1), \dots, (s_n, \delta_n) \rangle$이 줄인 낱말이라는 것과 같다. 줄인 낱말 $w$에서는 (i)과 $\rho(w) = w$에 의해 첫째 조건이 $g = w$와 같다. $g$ 자신이 줄인 낱말이므로 이런 $w$는 있고 하나뿐이다. $n \ge 1$이면 $w \ne \varepsilon$이다.

(iii) $k \ge 0$이면 $s^k$는 모든 항이 $\kappa_S(s)$인 길이 $k$인 열의 곱이고(군의 유한 곱의 (6)), 글자가 모두 $(s, 1)$인 낱말은 줄인 낱말이므로 (i)과 (ii)에 의해 $s^k$는 그 낱말이다. $k < 0$이면 $s^k = (s^{-1})^{-k}$이므로 같은 방법으로 글자가 모두 $(s, -1)$인 길이 $-k$인 낱말이다. 자연수 $k$에서 $\operatorname{len}(s^k) = k \ne 0$이므로 $s^k \ne \varepsilon$이다.

**(5)의 증명.** (i) 기호열의 (1)과 낱말의 (1)의 (iv)이다. (ii) $gh = \rho(g \frown h)$이고 $\operatorname{len}(g \frown h) = \operatorname{len}(g) + \operatorname{len}(h)$이므로 앞 문장은 낱말의 (6)의 (iii)이다. $g \frown h$가 줄인 낱말이면 낱말의 (3)에 의해 $gh = g \frown h$이고 등호가 성립한다. 거꾸로 등호가 성립한다고 하자. 낱말의 (6)의 (i)에 의해 $g \frown h$에서 지우기 $k$번으로 $gh$에 이르고, (ii)에 의해 길이가 $2k$만큼 줄어드므로 $k = 0$이다. 곧 $gh = g \frown h$이고 이것은 줄인 낱말이다.

(iii) 존재는 낱말의 (8)이다. $z$는 $g$의 뒷부분이고 $g_1$은 앞부분이며 $h_1$은 $h$의 뒷부분이므로 셋 다 $F(S)$의 원소이고, $z^{-1} = \operatorname{inv}(z)$이다. 거꾸로 세 식을 만족하면 $g_1 \frown h_1 = gh$는 줄인 낱말이므로 낱말의 (8)의 세 조건이 성립하고, 그런 것은 하나뿐이다.

**(6)의 증명.** 낱말의 (9)의 (ii)에 의해 $S'$ 위의 줄인 낱말은 $S$ 위의 줄인 낱말 가운데 나오는 원소가 모두 $S'$에 속하는 것이고, 그런 두 낱말의 곱은 $S'$에서 정하든 $S$에서 정하든 같다. 따라서 $F(S') \subseteq F(S)$는 곱에 대해 닫혀 있고 제한한 곱으로 군이다. (4)를 $S'$에 쓰면 군 $F(S')$에서 $\kappa_{S'}(S') = \kappa_S(S')$이 생성하는 부분군은 $F(S')$이고, 부분집합으로 생성한 부분군의 (5)에 의해 이것은 $F(S)$에서 만든 $\langle \kappa_S(S') \rangle$과 같다. 마지막 식은 나오는 원소에 관한 설명에서 바로 나온다.

**(7)의 증명.** $E$가 원소를 $m$개 갖는다고 하고 $e : \{1, \dots, m\} \to E$를 전단사라 하자. $0 \le k \le m$인 모든 정수 $k$에 대해, $1 \le i \le k$인 모든 $i$에서 $e(i)$에 나오는 원소가 모두 $w$에 나오는 낱말 $w$가 있음을 $k$에 대한 귀납법으로 보인다. $k = 0$이면 $w = \varepsilon$으로 둔다. $k$에서 $w$이면 $k + 1$에서는 낱말의 (9)의 (i)에 의해 $w \frown e(k + 1)$이다. $k = m$일 때의 $w$에 나오는 원소 전체를 $S_0$으로 두면, 낱말의 (9)의 (i)에 의해 $S_0$은 유한집합이고 (6)에 의해 $E \subseteq F(S_0)$이다.

**(8)의 증명.** $\{1, -1\}$은 유한집합이므로 [[operations-on-countable-sets|가산집합의 연산]]의 (6)과 (3)에 의해 $S^{\pm} = S \times \{1, -1\}$은 가산이고, [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열은 가산이다]]의 (2)에 의해 $(S^{\pm})^*$의 부분집합 $F(S)$는 가산이다. $s \in S$이면 (3)의 (iii)에 의해 $s$의 위수가 무한하므로, [[order-of-an-element|원소의 위수]]의 (6)에 의해 $F(S)$는 유한군이 아니다.

**(9)의 증명.** (i) 글자가 없으므로 낱말은 $\varepsilon$뿐이다. (ii) (4)와 부분집합으로 생성한 부분군의 (3)에 의해 $F(S) = \langle \{s\} \rangle$은 $s$가 생성하는 순환군이고 $s$의 위수는 무한하므로, [[classification-of-cyclic-groups|순환군의 분류]]의 (1)이 결론이다. $\blacksquare$
:::

## 예시와 반례

:::example[두 원소로 만든 자유군에서의 계산]
$S = \{x, y\}$, $x \ne y$라 합시다. $g = x y x^{-1}$과 $h = x y^{-1} y^{-1}$은 줄인 꼴입니다. 이어 붙이면 $x$와 그 역글자가 만나 지워지고, 이어서 $y$와 $y^{-1}$이 지워져
$$
\begin{aligned}
gh &= x y x^{-1} x y^{-1} y^{-1} \\
&= x y y^{-1} y^{-1} \\
&= x y^{-1}
\end{aligned}
$$
입니다. (5)의 (iii)에서 $g_1 = x$, $z = y x^{-1}$, $z^{-1} = x y^{-1}$, $h_1 = y^{-1}$이고, 길이는 $3 + 3$에서 $2$로 $4$만큼 줄었습니다. 역원은 $g^{-1} = x y^{-1} x^{-1}$입니다.
:::

:::example[서로 다른 두 원소는 교환되지 않는다]
$s, t \in S$이고 $s \ne t$이면 $F(S)$에서 $st \ne ts$입니다. 두 식이 모두 줄인 꼴이고, 첫 글자가 각각 $(s, 1)$과 $(t, 1)$로 다르므로 (3)의 (ii)에 의해 서로 다른 원소입니다. 따라서 $S$에 서로 다른 두 원소가 있으면 $F(S)$는 아벨군이 아닙니다. $S$의 원소가 하나 이하이면 (9)에 의해 $F(S)$는 자명군이거나 $(\mathbb{Z}, +)$와 동형이므로 아벨군입니다.
:::

:::counterexample[거듭제곱의 곱을 모아 쓰면 달라지는 두 원소]
$S = \{x, y\}$, $x \ne y$일 때 $(xy)^2$과 $x^2y^2$은 $F(S)$에서 다릅니다. 앞의 것은 $xyxy$, 뒤의 것은 $xxyy$이고 둘 다 길이가 $4$인 줄인 꼴이지만 둘째 글자가 다릅니다. 아벨군에서는 두 식이 같은 원소를 나타냅니다.
:::

:::counterexample[κ_S(S) 는 부분군이 아니다]
$F(S)$를 생성하는 집합 $\kappa_S(S)$는 어떤 $S$에서도 부분군이 아닙니다. 항등원 $\varepsilon$은 길이가 $0$인데 $\kappa_S(S)$의 원소는 모두 길이가 $1$이기 때문입니다. $S = \emptyset$이면 $\kappa_S(S)$는 공집합이고, 이때도 부분군이 아니지만 자명군 $F(\emptyset)$을 생성합니다.
:::

## 확인 질문

:::check[$F(S)$의 원소 $g$가 $g^2 = \varepsilon$이면 $g = \varepsilon$인가?]
그렇습니다. (5)의 (iii)을 $h = g$에 쓰면 $g = g_1 \frown z = z^{-1} \frown h_1$이고 $gg = g_1 \frown h_1 = \varepsilon$이므로 $g_1 = h_1 = \varepsilon$이고 $g = z = z^{-1}$입니다. $n = \operatorname{len}(g) \ge 1$이라 하고 글자를 비교하면, $1 \le i \le n$인 모든 $i$에서 $g(i)$는 $g(n + 1 - i)$의 역글자입니다. $n$이 홀수이면 $n = 2i - 1$인 $i$에서 $g(i)$가 자기 자신의 역글자가 되고, $n = 2i$이면 이웃한 두 글자 $g(i)$와 $g(i + 1)$이 서로 역글자가 됩니다. 앞의 것은 글자의 성질에, 뒤의 것은 $g$가 줄인 낱말이라는 것에 어긋납니다.
:::

:::check[$S' \subseteq S$이고 $S' \ne S$이면 $F(S') \ne F(S)$인가?]
그렇습니다. $s \in S$이고 $s \notin S'$이면 $\kappa_S(s)$에는 $s$가 나오므로 (6)에 의해 $F(S')$에 속하지 않습니다. 그러나 두 군이 동형일 수는 있습니다. 예를 들어 $S = \{0, 1, 2, \dots\}$, $S' = \{1, 2, \dots\}$이면 글자 $(n, \delta)$를 $(n + 1, \delta)$로 바꾸는 함수가 $F(S)$에서 $F(S')$으로의 동형사상을 줍니다.
:::
