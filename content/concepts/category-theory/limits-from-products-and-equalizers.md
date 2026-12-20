---
title: 곱과 동등자로 극한 만들기
title_en: Limits from Products and Equalizers
aliases: [곱과 동등자로 만든 극한, 모든 곱과 동등자가 있으면 모든 극한이 있다, 유한 극한, 당김과 끝 대상, limits from products and equalizers, finite limits from pullbacks]
kind: theorem
field: category-theory
msc: ["18A30"]
level: undergrad
summary: 도식 D 의 대상 전체의 족의 곱 P 와 사상 전체에 대한 공역의 족의 곱 Q 가 있으면, 두 사상 s, t ∈ A(P, Q) 를 만들 수 있고, s 와 t 의 동등자가 D 의 극한을 준다. 거꾸로 D 의 극한이 있으면 s 와 t 의 동등자가 있다. 따라서 모든 곱과 동등자를 갖는 범주는 모든 모양의 극한을 갖고, 두 대상의 곱·끝 대상·동등자를 갖는 범주와 끝 대상과 당김을 갖는 범주는 유한 극한을 갖는다.
requires: [function, recursion-theorem, finite-set, adding-or-removing-an-element, mathematical-induction, category, isomorphism-in-a-category, functor, categories-of-structures, initial-and-terminal-objects, product-in-a-category, products-in-categories-of-structures, cone-and-limit, equalizer, pullback]
proof: full
sources:
  - ref: leinster-basic-category-theory
    loc: "5.1절 Limits: definition and examples, 소제목 Products, Example 5.1.9, p.112. 소제목 Equalizers, Example 5.1.12, p.113. 소제목 The definition of limit, Definition 5.1.25 와 그 뒤 문단, Proposition 5.1.26, p.121, 그 뒤의 설명, p.122. 연습문제 Exercise 5.1.38, Exercise 5.1.39, p.125"
    checked: original
    note: "출처 Proposition 5.1.26 은 (a) 모든 곱과 동등자를 갖는 범주는 모든 극한을 갖고, (b) 두 대상의 곱(binary products), 끝 대상, 동등자를 갖는 범주는 유한 극한을 갖는다고 진술한다. 이 항목의 (3)과 (4)의 (ii)가 그것이다. 출처의 증명은 연습문제 Exercise 5.1.38 로 남겨져 있고, 그 (a)가 s 의 u-성분을 곱의 사영 pr_J 와 Du 의 합성으로, t 의 u-성분을 pr_K 로 정해 그 동등자가 극한 뿔임을 보이라고 하며, (b)는 'Adapt the argument to prove Proposition 5.1.26(b).' 라고만 한다. 이 항목의 (1)이 그 (a)를 진술과 증명으로 쓴 것이고, 출처 p.122 의 설명이 Set 에서 같은 두 함수 s, t 를 만든다. (2)(극한이 있으면 동등자가 있다)와 (4)의 (i)(유한집합 위의 족의 곱이 있다는 것을 원소의 개수에 대한 귀납으로)는 이 항목이 증명한 것이다. (4)의 (i)의 n = 0 경우에 쓰는 사실(빈 족의 곱은 끝 대상이다)은 출처 Example 5.1.9 (p.112)이다. 출처 p.122 의 설명은 Set 의 극한 공식 (5.16) 이 곱의 부분집합이고 Example 5.1.12 처럼 곱과 동등자로 쓸 수 있다는 것에서 이 생각이 나왔다고 적는다. 출처 Exercise 5.1.39 (당김과 끝 대상을 갖는 범주는 유한 극한을 갖는다)가 이 항목의 (5)이다. 출처의 'all products' 는 이 강의에서 '모든 집합 위의 대상의 족의 곱'으로 읽었다. 예시 '곱과 동등자로 만든 당김'은 (1)과 같은 발상을 당김 하나에 직접 쓴 것이고, 출처 Example 5.1.12 (p.113, 연립방정식의 해 집합을 곱과 동등자로 쓰기)와도 같은 발상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
범주, 사상 집합, $\operatorname{dom}$, $\operatorname{cod}$는 [[category|범주]]의 것이고, 동형사상은 [[isomorphism-in-a-category|범주의 동형사상]]의 것이다. 끝 대상은 [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 것이고, 두 대상의 곱, 대상의 족, 사상족, 족의 곱과 $\langle f_i \rangle_{i \in I}$는 [[product-in-a-category|범주의 곱]]의 것이다. 도식, 뿔, $\operatorname{Cn}(A, D)$, 극한, 유한 범주, "극한을 갖는다", "유한 극한을 갖는다"는 [[cone-and-limit|도식·뿔·극한]]의 것이고, 동등자는 [[equalizer|동등자]]의, 당김은 [[pullback|당김]]의 것이다. 아래에서 $\mathscr{A}$와 $\mathscr{I}$는 범주이고 $D : \mathscr{I} \to \mathscr{A}$는 도식이다.

**두 족.** 대상 $i$에서의 값이 $D(i)$인 $\operatorname{Ob}\mathscr{I}$ 위의 대상의 족을 $D_{\mathrm{Ob}}$로, 사상 $u$에서의 값이 $D(\operatorname{cod} u)$인 $\operatorname{Mor}\mathscr{I}$ 위의 대상의 족을 $D_{\mathrm{cod}}$로 쓴다.

**두 사상.** $(P, \pi)$가 $D_{\mathrm{Ob}}$의 곱이고 $(Q, \rho)$가 $D_{\mathrm{cod}}$의 곱이라 하자. $u$에서의 값이 $D(u) \circ \pi_{\operatorname{dom} u}$인 사상족과 $u$에서의 값이 $\pi_{\operatorname{cod} u}$인 사상족은 둘 다 $P$에서 $D_{\mathrm{cod}}$로의 사상족이다. 그것들이 $(Q, \rho)$를 거쳐 나뉘는 사상을 차례로
$$
\begin{gathered}
s = \langle D(u) \circ \pi_{\operatorname{dom} u} \rangle_{u \in \operatorname{Mor}\mathscr{I}}, \\
t = \langle \pi_{\operatorname{cod} u} \rangle_{u \in \operatorname{Mor}\mathscr{I}}
\end{gathered}
$$
로 쓴다. 곧 $s, t \in \mathscr{A}(P, Q)$이고 모든 $u$에서 $\rho_u \circ s = D(u) \circ \pi_{\operatorname{dom} u}$, $\rho_u \circ t = \pi_{\operatorname{cod} u}$이다. $g \in \mathscr{A}(A, P)$이면 $i$에서의 값이 $\pi_i \circ g$인 함수 $\operatorname{Ob}\mathscr{I} \to \operatorname{Mor}\mathscr{A}$를 $\pi \circ g$로 쓴다.

다음이 성립한다. (1)과 (2)에서 $(P, \pi)$, $(Q, \rho)$, $s$, $t$는 위와 같다.

1. (동등자가 극한을 준다)
   - (i) $A$가 대상이고 $g \in \mathscr{A}(A, P)$이면, $\pi \circ g \in \operatorname{Cn}(A, D)$인 것은 정확히 $s \circ g = t \circ g$일 때이다.
   - (ii) 모든 $f \in \operatorname{Cn}(A, D)$에 대하여 $\pi \circ g = f$인 $g \in \mathscr{A}(A, P)$가 정확히 하나 있고, 그것은 $\langle f_i \rangle_{i \in \operatorname{Ob}\mathscr{I}}$이다.
   - (iii) $(E, e)$가 $s$와 $t$의 동등자이면 $(E, \pi \circ e)$는 $D$의 극한이다.
2. (극한이 동등자를 준다) $(L, p)$가 $D$의 극한이면 $(L, \langle p_i \rangle_{i \in \operatorname{Ob}\mathscr{I}})$는 $s$와 $t$의 동등자이다. 따라서 $D$의 극한이 있는 것은 정확히 $s$와 $t$의 동등자가 있을 때이다.
3. (모든 극한) $\mathscr{A}$에서 모든 집합 위의 모든 대상의 족이 곱을 갖고, 모든 평행한 두 사상이 동등자를 가지면, $\mathscr{A}$는 모든 범주 $\mathscr{I}$에 대해 모양 $\mathscr{I}$의 극한을 갖는다.
4. (유한 극한) $\mathscr{A}$에 끝 대상이 있고, 모든 두 대상이 곱을 갖고, 모든 평행한 두 사상이 동등자를 갖는다고 하자.
   - (i) 유한집합 위의 모든 대상의 족은 곱을 갖는다.
   - (ii) $\mathscr{A}$는 유한 극한을 갖는다.
5. (당김과 끝 대상) $\mathscr{A}$에 끝 대상이 있고, 공역이 같은 모든 두 사상이 당김을 갖는다고 하자.
   - (i) 모든 두 대상은 곱을 갖는다.
   - (ii) $X, Y \in \operatorname{Ob}\mathscr{A}$, $s', t' \in \mathscr{A}(X, Y)$이고 $(R, r_1, r_2)$가 $Y$와 $Y$의 곱이라 하자. $d = \langle s', t' \rangle$, $\delta = \langle 1_Y, 1_Y \rangle \in \mathscr{A}(Y, R)$로 두고 $(E, e, k)$가 $d$와 $\delta$의 당김이면, $(E, e)$는 $s'$과 $t'$의 동등자이다.
   - (iii) $\mathscr{A}$는 유한 극한을 갖는다.
:::

:::english
Hom-sets, $\operatorname{dom}$ and $\operatorname{cod}$ are as in the item on categories; terminal objects, products, families and $\langle f_i \rangle$ as in the items on terminal objects and products; diagrams, cones, $\operatorname{Cn}(A, D)$, limits and finite limits as in the item on cones and limits; equalizers and pullbacks as in their items. Let $D : \mathscr{I} \to \mathscr{A}$ be a diagram.

**Two families.** $D_{\mathrm{Ob}}$ is the family on $\operatorname{Ob}\mathscr{I}$ with value $D(i)$ at $i$, and $D_{\mathrm{cod}}$ the family on $\operatorname{Mor}\mathscr{I}$ with value $D(\operatorname{cod} u)$ at $u$.

**Two morphisms.** Given products $(P, \pi)$ of $D_{\mathrm{Ob}}$ and $(Q, \rho)$ of $D_{\mathrm{cod}}$, let $s, t \in \mathscr{A}(P, Q)$ be determined by $\rho_u \circ s = D(u) \circ \pi_{\operatorname{dom} u}$ and $\rho_u \circ t = \pi_{\operatorname{cod} u}$. For $g \in \mathscr{A}(A, P)$, $\pi \circ g$ is the function whose value at $i$ is $\pi_i \circ g$.

1. (Equalizers give limits) (i) $\pi \circ g$ is a cone exactly when $s \circ g = t \circ g$. (ii) Every cone $f$ with vertex $A$ is $\pi \circ g$ for exactly one $g$, namely $\langle f_i \rangle$. (iii) If $(E, e)$ is an equalizer of $s$ and $t$, then $(E, \pi \circ e)$ is a limit of $D$.
2. (Limits give equalizers) If $(L, p)$ is a limit of $D$, then $(L, \langle p_i \rangle)$ is an equalizer of $s$ and $t$. Hence $D$ has a limit exactly when $s$ and $t$ have an equalizer.
3. (All limits) If every family of objects indexed by a set has a product and every parallel pair has an equalizer, then $\mathscr{A}$ has limits of every shape.
4. (Finite limits) If $\mathscr{A}$ has a terminal object, binary products and equalizers, then (i) every family indexed by a finite set has a product, and (ii) $\mathscr{A}$ has finite limits.
5. (Pullbacks and a terminal object) If $\mathscr{A}$ has a terminal object and pullbacks, then (i) it has binary products; (ii) for $s', t' \in \mathscr{A}(X, Y)$, a product $(R, r_1, r_2)$ of $Y$ with itself, $d = \langle s', t' \rangle$ and $\delta = \langle 1_Y, 1_Y \rangle$, any pullback $(E, e, k)$ of $d$ and $\delta$ gives an equalizer $(E, e)$ of $s'$ and $t'$; (iii) $\mathscr{A}$ has finite limits.
:::

## 직관

뿔은 대상마다 사상 $f_i : A \to D(i)$를 하나씩 정하고, 그것들이 $D$의 모든 사상 $u : i \to j$에 대해 $D(u) \circ f_i = f_j$를 만족하는 것입니다. 앞부분, 곧 "대상마다 사상을 하나씩"은 곱 $P$로 가는 사상 하나 $g$와 같습니다. 뒷부분, 곧 "사상마다 등식 하나씩"은 곱 $Q$로 가는 두 사상 $s \circ g$와 $t \circ g$가 같다는 등식 하나로 모을 수 있습니다. $Q$의 $u$번째 성분에서 $s \circ g$는 $D(u) \circ f_{\operatorname{dom} u}$이고 $t \circ g$는 $f_{\operatorname{cod} u}$이기 때문입니다. 그래서 뿔은 $s \circ g = t \circ g$인 $g$와 같고((1)), 그런 $g$를 모두 받아 주는 것이 동등자이므로 동등자가 곧 극한입니다.

집합에서 보면 이것은 극한 $L_D$를 "곱집합 안에서 방정식 $D(u)(x(i)) = x(j)$를 모두 만족하는 원소의 집합"으로 만드는 것과 같습니다([[limits-of-sets|집합의 극한]]). 방정식을 모아 두 함수가 같다는 하나의 방정식으로 쓰고, 그 해의 집합을 동등자로 얻습니다.

곱이 무한한 족에 대해서도 있어야 하는 것은 모양이 무한일 때뿐입니다. 모양이 유한 범주이면 대상도 사상도 유한 개이므로 유한한 족의 곱만 있으면 되고, 그것은 두 대상의 곱을 거듭해 만들 수 있습니다((4)). 원소가 없는 족의 곱은 끝 대상이므로 끝 대상도 가정에 들어갑니다. 당김은 끝 대상 위에서 곱이 되고, 두 사상 $s'$, $t'$을 짝 $\langle s', t' \rangle : X \to Y \times Y$로 묶어 대각선 $\langle 1_Y, 1_Y \rangle$과 당기면 $s' \circ e = t' \circ e$인 부분이 나오므로((5)), 끝 대상과 당김만으로도 유한 극한이 모두 생깁니다.

이 정리는 "모든 극한을 갖는다"를 "극한이 있다"는 존재로만 말합니다. 도식마다 곱 둘과 동등자 하나가 있다는 것을 쓸 뿐이고, 도식마다 극한을 하나씩 골라 두는 함수를 만들지 않습니다.

## 증명

:::idea
(1)은 곱의 정의를 두 번 풀어 쓰는 것입니다. $s \circ g$와 $t \circ g$는 $Q$로 가는 사상이므로, 같은지는 모든 $\rho_u$와의 합성을 비교하면 됩니다. (2)는 (1)의 대응을 거꾸로 읽습니다. (4)의 (i)은 원소의 개수에 대한 귀납이고, 원소 하나를 떼어 낸 족의 곱과 그 원소의 곱을 다시 곱합니다. (5)는 (4)를 쓰기 위해 두 대상의 곱과 동등자를 당김으로 만듭니다.
:::

:::proof
**(1)** (i) $g \in \mathscr{A}(A, P)$이면 모든 $i$에서 $\pi_i \circ g \in \mathscr{A}(A, D(i))$이므로 $\pi \circ g$는 (K1)을 만족한다. $u \in \mathscr{I}(i, j)$이면
$$
\begin{gathered}
\rho_u \circ s \circ g = D(u) \circ \pi_i \circ g, \\
\rho_u \circ t \circ g = \pi_j \circ g
\end{gathered}
$$
이다. [[product-in-a-category|범주의 곱]]의 (3)의 (ii)(족의 곱에 대한 진술)에 의해 $s \circ g = t \circ g$인 것은 정확히 모든 $u$에서 $\rho_u \circ s \circ g = \rho_u \circ t \circ g$일 때이고, 위 두 식에 의해 이것은 정확히 모든 $u \in \mathscr{I}(i, j)$에서 $D(u) \circ (\pi_i \circ g) = \pi_j \circ g$, 곧 $\pi \circ g$가 (K2)를 만족할 때이다.

(ii) $f \in \operatorname{Cn}(A, D)$이면 (K1)에 의해 $f$는 $A$에서 $D_{\mathrm{Ob}}$로의 사상족이다. 곱의 정의에 의해 모든 $i$에서 $\pi_i \circ g = f_i$인 $g \in \mathscr{A}(A, P)$가 정확히 하나 있고 그것이 $\langle f_i \rangle_{i \in \operatorname{Ob}\mathscr{I}}$이다. "모든 $i$에서 $\pi_i \circ g = f_i$"는 두 함수 $\pi \circ g$와 $f$가 같다는 것과 같다.

(iii) $s \circ e = t \circ e$이므로 (i)에 의해 $(E, \pi \circ e)$는 $D$ 위의 뿔이다. $(A, f)$가 $D$ 위의 뿔이라 하자. (ii)의 $g = \langle f_i \rangle$에 대해 $\pi \circ g = f$이고, (i)에 의해 $s \circ g = t \circ g$이다. $h \in \mathscr{A}(A, E)$에 대하여 "모든 $i$에서 $(\pi_i \circ e) \circ h = f_i$"는 $\pi \circ (e \circ h) = f$와 같고, (ii)의 유일성에 의해 이것은 $e \circ h = g$와 같다. 동등자의 정의에 의해 $e \circ h = g$인 $h$는 정확히 하나 있다. 따라서 $f$가 $(E, \pi \circ e)$를 거쳐 나뉘는 사상이 정확히 하나 있다.

**(2)** $e = \langle p_i \rangle_{i \in \operatorname{Ob}\mathscr{I}} \in \mathscr{A}(L, P)$로 두면 $\pi \circ e = p \in \operatorname{Cn}(L, D)$이므로 (1)의 (i)에 의해 $s \circ e = t \circ e$이다. $A$가 대상이고 $g \in \mathscr{A}(A, P)$가 $s \circ g = t \circ g$를 만족한다고 하자. (1)의 (i)에 의해 $\pi \circ g \in \operatorname{Cn}(A, D)$이다. $h \in \mathscr{A}(A, L)$에 대하여, (1)의 (ii)의 유일성에 의해 $e \circ h = g$인 것은 정확히 $\pi \circ (e \circ h) = \pi \circ g$일 때이고, $\pi \circ (e \circ h) = p \circ h$이므로 이것은 정확히 모든 $i$에서 $p_i \circ h = \pi_i \circ g$일 때이다. 극한의 정의에 의해 그런 $h$가 정확히 하나 있다. 따라서 $(L, e)$는 $s$와 $t$의 동등자이다. 마지막 문장은 (1)의 (iii)과 이것을 합친 것이다.

**(3)** $D : \mathscr{I} \to \mathscr{A}$가 도식이라 하자. 가정에 의해 $D_{\mathrm{Ob}}$의 곱 $(P, \pi)$와 $D_{\mathrm{cod}}$의 곱 $(Q, \rho)$가 있고, 그것들로 만든 $s$와 $t$의 동등자가 있다. (1)의 (iii)에 의해 $D$의 극한이 있다.

**(4)** (i) 정수 $n \ge 0$에 대한 다음 명제를 $M_n$이라 하자: "원소를 $n$개 갖는 모든 집합 $I$와 $I$ 위의 모든 대상의 족 $X$는 곱을 갖는다." [[mathematical-induction|수학적 귀납법]]으로 모든 $n$에서 $M_n$을 보인다.

$n = 0$이면 [[finite-set|유한집합과 원소의 개수]]의 (F2)에 의해 $I = \emptyset$이고, [[product-in-a-category|범주의 곱]]의 (6)의 (i)에 의해 끝 대상 $T$에 대한 $(T, \emptyset)$가 $X$의 곱이다.

$M_n$을 가정하고 $I$가 원소를 $n + 1$개 갖는다고 하자. 전단사 $\{1, \dots, n+1\} \to I$의 $n + 1$에서의 값을 $j$로 두면 $j \in I$이고, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $I' = I - \{j\}$는 원소를 $n$개 갖는다. $M_n$에 의해 $X$의 $I'$으로의 제한 $X|_{I'}$은 곱 $(P', p')$을 갖고, 가정에 의해 $P'$과 $X_j$는 곱 $(P, r_1, r_2)$를 갖는다. $i \in I'$이면 $p_i = p'_i \circ r_1$, $p_j = r_2$로 정한 $I$ 위의 함수 $p$([[recursion-theorem|재귀 정리]]의 (1))는 $P$에서 $X$로의 사상족이다. $(P, p)$가 $X$의 곱임을 보인다. $f$가 $A$에서 $X$로의 사상족이라 하자. $h \in \mathscr{A}(A, P)$에 대하여 "모든 $i \in I$에서 $p_i \circ h = f_i$"는
$$
\begin{gathered}
\text{모든 } i \in I' \text{에서 } p'_i \circ (r_1 \circ h) = f_i, \\
r_2 \circ h = f_j
\end{gathered}
$$
와 같다. 첫째 조건은 곱 $(P', p')$의 유일성에 의해 $r_1 \circ h = \langle f_i \rangle_{i \in I'}$과 같으므로, 두 조건은 함께 $h = \langle \langle f_i \rangle_{i \in I'}, f_j \rangle$와 같다. 따라서 그런 $h$가 정확히 하나 있고 $M_{n+1}$이 성립한다.

(ii) $\mathscr{I}$가 유한 범주이고 $D : \mathscr{I} \to \mathscr{A}$가 도식이라 하자. $\operatorname{Mor}\mathscr{I}$는 유한집합이고 [[cone-and-limit|도식·뿔·극한]]의 (6)에 의해 $\operatorname{Ob}\mathscr{I}$도 유한집합이다. (i)에 의해 $D_{\mathrm{Ob}}$와 $D_{\mathrm{cod}}$는 곱을 갖고, 가정에 의해 그것들로 만든 $s$와 $t$는 동등자를 가지므로, (1)의 (iii)에 의해 $D$의 극한이 있다.

**(5)** (i) $T$가 끝 대상이고 $X, Y$가 대상이면 $\mathscr{A}(X, T)$, $\mathscr{A}(Y, T)$의 하나뿐인 원소 $a$, $b$의 당김 $(P, p_1, p_2)$가 있고, [[pullback|당김]]의 (4)에 의해 그것은 $X$와 $Y$의 곱이다.

(ii) 곱 $(R, r_1, r_2)$에서 $r_1 \circ d = s'$, $r_2 \circ d = t'$, $r_1 \circ \delta = r_2 \circ \delta = 1_Y$이다. 당김의 등식 $d \circ e = \delta \circ k$에 $r_1$과 $r_2$를 합성하면
$$
\begin{gathered}
s' \circ e = r_1 \circ \delta \circ k = k, \\
t' \circ e = r_2 \circ \delta \circ k = k
\end{gathered}
$$
이므로 $s' \circ e = t' \circ e$이다. $f \in \mathscr{A}(A, X)$가 $s' \circ f = t' \circ f$를 만족한다고 하자. $r_1 \circ d \circ f = s' \circ f = r_1 \circ \delta \circ (s' \circ f)$이고 $r_2 \circ d \circ f = t' \circ f = s' \circ f = r_2 \circ \delta \circ (s' \circ f)$이므로, [[product-in-a-category|범주의 곱]]의 (3)의 (ii)에 의해 $d \circ f = \delta \circ (s' \circ f)$이다. 당김의 정의에 의해 $e \circ h = f$이고 $k \circ h = s' \circ f$인 $h \in \mathscr{A}(A, E)$가 있다. $h' \in \mathscr{A}(A, E)$가 $e \circ h' = f$만 만족해도 $k \circ h' = s' \circ e \circ h' = s' \circ f$이므로, [[pullback|당김]]의 (1)에 의해 $h' = h$이다. 따라서 $e \circ h = f$인 $h$는 정확히 하나이고, $(E, e)$는 $s'$과 $t'$의 동등자이다.

(iii) (i)에 의해 모든 두 대상이 곱을 갖고, 특히 $Y$와 $Y$의 곱이 있으므로 (ii)에 의해 모든 평행한 두 사상이 동등자를 갖는다. 끝 대상이 있으므로 (4)의 (ii)에 의해 $\mathscr{A}$는 유한 극한을 갖는다.
:::

## 예시와 반례

:::example[곱과 동등자로 만든 당김]
$s \in \mathscr{A}(X, Z)$, $t \in \mathscr{A}(Y, Z)$이고 $(R, r_1, r_2)$가 $X$와 $Y$의 곱이며 $(E, e)$가 $s \circ r_1$과 $t \circ r_2$의 동등자라 합시다. 그러면 $(E, r_1 \circ e, r_2 \circ e)$는 $s$와 $t$의 당김입니다. 먼저 $s \circ (r_1 \circ e) = t \circ (r_2 \circ e)$입니다. $s \circ f_1 = t \circ f_2$이면 $g = \langle f_1, f_2 \rangle$에서 $s \circ r_1 \circ g = s \circ f_1 = t \circ f_2 = t \circ r_2 \circ g$이고, $h \in \mathscr{A}(A, E)$에 대하여 "$r_1 \circ e \circ h = f_1$이고 $r_2 \circ e \circ h = f_2$"는 곱의 유일성에 의해 $e \circ h = g$와 같으므로, 그런 $h$는 정확히 하나입니다. 집합에서는 $R = X \times Y$이고 $E = \{(x, y) \in X \times Y : s(x) = t(y)\}$이므로 [[pullback|당김]]의 (5)의 집합이 그대로 나옵니다.
:::

:::counterexample[동등자는 늘 있지만 두 대상의 곱이 없는 범주]
$\mathfrak{U} = \{0, 1\}$이라 합시다. [[equalizer|동등자]]의 (5)의 (ii)에 의해 $\mathbf{Set}_{\mathfrak{U}}$의 평행한 두 사상에는 늘 동등자가 있고, [[initial-and-terminal-objects|시작 대상과 끝 대상]]의 (5)의 (ii)에 의해 $\{0\}$은 끝 대상입니다. 그러나 [[products-in-categories-of-structures|집합·군·위상공간·가군의 범주에서의 곱]]의 (6)에 의해 $\{0, 1\}$과 $\{0, 1\}$의 곱이 없습니다. 두 대상의 곱은 원소가 둘인 이산 범주 모양의 극한이므로([[cone-and-limit|도식·뿔·극한]]의 (7)의 (i)), 이 범주는 유한 극한을 갖지 않습니다. 따라서 (4)에서 곱의 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[모양이 이산 범주이면 s 와 t 는 무엇이고 극한은 무엇인가?]
$\mathscr{I}$가 집합 $S$ 위의 이산 범주이면 사상은 항등사상 $(i, i)$뿐이고 $\operatorname{dom}(i, i) = \operatorname{cod}(i, i) = i$, $D(i, i) = 1_{D(i)}$입니다. 그러면 모든 $u = (i, i)$에서 $\rho_u \circ s = 1_{D(i)} \circ \pi_i = \pi_i = \rho_u \circ t$이므로 곱의 유일성에 의해 $s = t$입니다. [[equalizer|동등자]]의 (4)에 의해 $(P, 1_P)$가 동등자이고, (1)의 (iii)이 주는 극한은 $(P, \pi \circ 1_P) = (P, \pi)$, 곧 족 $D_{\mathrm{Ob}}$의 곱입니다. 이것은 [[cone-and-limit|도식·뿔·극한]]의 (7)의 (i)과 맞습니다.
:::

:::check[모양이 빈 범주이면 (1)은 무엇을 말하는가?]
$\operatorname{Ob}\mathscr{I} = \operatorname{Mor}\mathscr{I} = \emptyset$이면 $D_{\mathrm{Ob}}$와 $D_{\mathrm{cod}}$는 빈 족이므로 [[product-in-a-category|범주의 곱]]의 (6)의 (i)에 의해 $P$와 $Q$는 끝 대상이고 $\pi = \rho = \emptyset$입니다. $Q$가 끝 대상이므로 $\mathscr{A}(P, Q)$의 원소는 하나뿐이고 $s = t$이며, 동등자 $(P, 1_P)$에서 극한 $(P, \emptyset)$가 나옵니다. 극한의 꼭짓점이 끝 대상이라는 것은 [[cone-and-limit|도식·뿔·극한]]의 (7)의 (ii)와 맞습니다.
:::
