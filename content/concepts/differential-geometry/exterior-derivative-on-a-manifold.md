---
title: 다양체의 외미분
title_en: "The Exterior Derivative on a Manifold"
aliases: ["다양체 위의 외미분", "외미분의 유일성", "외미분의 불변 공식", "외미분의 좌표 없는 공식", "exterior derivative on a manifold", "invariant formula for the exterior derivative"]
kind: theorem
field: differential-geometry
msc: ["58A10", "58A05"]
level: grad
summary: "함수에서는 미분이고, 쐐기곱에 대해 부호가 붙은 곱의 미분법을 만족하며, 두 번 하면 0이 되는 선형 연산이 미분형식 전체에 꼭 하나 있다는 것을 증명한다. 차트에서는 유클리드 공간의 외미분과 같고, 매끄러운 사상에 의한 당김과 바꿀 수 있으며, 벡터장과 리 괄호로 적는 공식이 있다."
requires: [differential-form-on-a-manifold, smooth-map-between-abstract-manifolds, differential-and-curves, vector-field-as-derivation, exterior-derivative, rules-for-the-exterior-derivative, pullback-of-a-form, pullback-commutes-with-exterior-derivative]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Differential forms, dg.tex:2163–2314, 2352–2385"
    checked: original
    note: "정리 2180–2209행, 증명 2250–2314행이다. 출처도 차트에서 식으로 정하고 범프 함수로 국소성을 얻어 유일성을 보인다. 당김과의 교환은 2352–2385행의 보조정리에 있다."
  - ref: seri-analysis-on-manifolds
    loc: "Exterior derivative; Lie derivative, 8-differentialforms.tex:387–507, 771–778; Line integrals, 6-cotangentbdl.tex:512–526; Frobenius Theorem, appendices.tex:77–82"
    checked: original
    note: "차트로 옮긴 정의 421–432행, 미분동형의 당김과의 교환 436–456행, 차트에 무관한 것 458–478행, 곱의 미분법과 d∘d = 0 487–507행이다. 일반의 매끄러운 사상에 대한 당김과의 교환은 480–485행의 연습문제이고, 1-형식의 불변 공식은 771–778행의 연습문제이다. 예시 '각의 형식'은 6-cotangentbdl.tex:512–526행의 형식과 같은 대상이고, 예시 '불변 공식을 쓰는 곳'의 두 벡터장은 appendices.tex:77–82행의 연습문제에서 표준 접촉분포를 펴는 것과 같다."
  - ref: sadun-differential-forms
    loc: "2장 Stokes' Theorem, Exercise 7, p.16"
    checked: original
    note: "예시 '각의 형식'과 같은 형식이 닫혀 있고 완전하지 않다는 것을 묻는 연습문제이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식, 쐐기곱, 당김, 계수, 벡터장을 넣은 함수는 [[differential-form-on-a-manifold|다양체 위의 미분형식]]의 것이고, 벡터장과 리 괄호는 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이다. $M$, $N$은 차원이 $m$, $n$인 다양체이다. 음이 아닌 정수 $k$마다 사상 $d : \Omega^k(M) \to \Omega^{k+1}(M)$이 꼭 하나씩 있어 다음 넷을 만족한다. $\omega \in \Omega^k(M)$이고 $\eta \in \Omega^l(M)$이다.

- (가) $d$는 $\mathbb{R}$ 위에서 선형이다.
- (나) $f \in \Omega^0(M) = C^\infty(M)$이면 $df$는 $p$에서의 값이 $d_pf$인 $1$-형식이다.
- (다) $d(\omega \wedge \eta) = d\omega \wedge \eta + (-1)^k\,\omega \wedge d\eta$이다.
- (라) $d(d\omega) = 0$이다.

$d\omega$를 $\omega$의 **외미분**(exterior derivative)이라 한다. 다음이 성립한다.

1. (차트) $(U, x)$가 $M$의 차트이면 $U$에서
   $$
   d\omega = \sum_{I \in \mathscr{P}_k(\{1, \dots, m\})} d\omega_I \wedge dx_I
   $$
   이다. $m \ge 1$이면 $(x^{-1})^*(d\omega) = d\bigl((x^{-1})^*\omega\bigr)$이고, 오른쪽의 $d$는 $\mathbb{R}^m$의 열린집합 $x(U)$에서의 [[exterior-derivative|외미분]]이다. 특히 $M$이 $\mathbb{R}^m$의 열린집합이면 두 외미분은 같다.
2. (국소성) $O \subseteq M$이 열린집합이면 $(d\omega)|_O = d(\omega|_O)$이다. 그래서 $O$에서 $\omega = \omega'$이면 $O$에서 $d\omega = d\omega'$이다.
3. (당김) $F : M \to N$이 매끄럽고 $\omega \in \Omega^k(N)$이면 $d(F^*\omega) = F^*(d\omega)$이다.
4. (함수로 만든 형식) $f, g_1, \dots, g_k \in C^\infty(M)$이면
   $$
   \begin{aligned}
   &d(f\,dg_1 \wedge \dots \wedge dg_k) \\
   &\ = df \wedge dg_1 \wedge \dots \wedge dg_k
   \end{aligned}
   $$
   이다.
5. (불변 공식) $X_0, \dots, X_k \in \mathfrak{X}(M)$이면
   $$
   \begin{aligned}
   &d\omega(X_0, \dots, X_k) \\
   &\ = \sum_{i=0}^{k} (-1)^i\,X_i(h_i) \\
   &\quad + \sum_{0 \le i < j \le k} (-1)^{i+j}\,h_{ij}, \\
   &h_i = \omega(X_0, \dots, \widehat{X_i}, \dots, X_k), \\
   &h_{ij} = \omega([X_i, X_j], X_0, \dots, \\
   &\qquad\quad \widehat{X_i}, \dots, \widehat{X_j}, \dots, X_k)
   \end{aligned}
   $$
   이다. $\widehat{X_i}$는 $X_i$를 뺀다는 표시이고, $X_i(h_i)$는 함수 $h_i$를 $X_i$로 미분한 것이다. 특히 $k = 1$이면
   $$
   \begin{aligned}
   &d\omega(X, Y) \\
   &\ = X(\omega(Y)) - Y(\omega(X)) \\
   &\quad - \omega([X, Y])
   \end{aligned}
   $$
   이다.
:::

:::english
On a manifold $M$ there are unique maps $d : \Omega^k(M) \to \Omega^{k+1}(M)$, $k \ge 0$, such that $d$ is $\mathbb{R}$-linear, $df$ has the value $d_pf$ at $p$ for functions $f$, $d(\omega \wedge \eta) = d\omega \wedge \eta + (-1)^k\omega \wedge d\eta$ for $\omega \in \Omega^k(M)$, and $d(d\omega) = 0$. The form $d\omega$ is the **exterior derivative** of $\omega$.

1. (Charts) In a chart $d\omega = \sum_I d\omega_I \wedge dx_I$, and for $m \ge 1$ the chart carries $d$ to the exterior derivative on an open subset of $\mathbb{R}^m$.
2. (Locality) $(d\omega)|_O = d(\omega|_O)$ for open $O \subseteq M$.
3. (Pullback) $d(F^*\omega) = F^*(d\omega)$ for smooth $F : M \to N$ and $\omega \in \Omega^k(N)$.
4. (Forms made from functions) $d(f\,dg_1 \wedge \dots \wedge dg_k) = df \wedge dg_1 \wedge \dots \wedge dg_k$.
5. (Invariant formula) For vector fields $X_0, \dots, X_k$,
   $$
   \begin{aligned}
   &d\omega(X_0, \dots, X_k) \\
   &\ = \sum_i (-1)^i X_i(h_i) \\
   &\quad + \sum_{i<j} (-1)^{i+j} h_{ij}, \\
   &h_i = \omega(X_0, \dots, \widehat{X_i}, \dots, X_k), \\
   &h_{ij} = \omega([X_i, X_j], X_0, \dots, \\
   &\qquad\quad \widehat{X_i}, \dots, \widehat{X_j}, \dots, X_k).
   \end{aligned}
   $$
   For $k = 1$ this reads $d\omega(X, Y) = X(\omega(Y)) - Y(\omega(X)) - \omega([X, Y])$.
:::

## 직관

차트에서 외미분을 계산하는 식은 이미 있습니다. 계수를 미분해 앞에 쐐기곱하면 됩니다. 걱정할 것은 차트를 바꾸면 답이 달라지지 않는가입니다. 유클리드 공간에서 외미분과 당김의 순서를 바꿀 수 있다는 것이 바로 이 걱정을 없앱니다. 좌표 바꾸기도 당김이기 때문입니다.

(가)–(라)는 차트를 말하지 않고 외미분을 정합니다. 형식은 점의 근방에서 함수 $f$와 $dg$들의 곱의 합이고, 네 규칙은 그런 곱의 외미분을 정해 버립니다. 그래서 규칙을 지키는 연산은 하나뿐이고, 어떤 공식이 외미분인지 알고 싶으면 규칙을 확인하면 됩니다.

(5)에서 괄호가 들어간 항은 벡터장이 상수가 아닌 것을 바로잡습니다. $X_i$로 함수 $\omega(\dots)$를 미분하면 $\omega$만 아니라 안에 넣은 벡터장도 미분되는데, 그 몫을 괄호가 지웁니다. 좌표 벡터장끼리는 괄호가 $0$이므로 첫 줄만 남습니다.

## 증명

:::idea
차트마다 식으로 $d$를 정하고, 좌표 바꾸기가 당김이라는 것으로 붙인다. 유일성은 범프 함수로 국소성을 먼저 얻은 뒤 $\sum_I f_I\,dg_I$ 꼴에서 본다. 불변 공식은 오른쪽이 $C^\infty(M)$ 위에서 선형임을 확인하고 좌표 벡터장에서만 견준다.
:::

:::hint
불변 공식의 오른쪽에서 $X_a$를 $fX_a$로 바꾸면 $f$가 미분된 항들이 생긴다. 첫째 합에서 생긴 $(-1)^i(X_if)\,\omega(\dots, \widehat{X_i}, \dots)$는 둘째 합의 어느 항과 지워지는가?
:::

:::proof
**(있다는 것과 (1)).** $m = 0$이면 $k \ge 1$인 $\Omega^k(M)$이 $\{0\}$이므로 $d = 0$이 모두 만족한다. $m \ge 1$이라 하자. 차트 $(U, x)$와 $\omega \in \Omega^k(U)$에 대하여 $d_x\omega = \sum_I d\omega_I \wedge dx_I$로 둔다. $(x^{-1})^*$를 취하고 다양체 위의 미분형식의 (4)의 (i)과 (5)를 쓰면 $(x^{-1})^*\omega$의 계수가 $\omega_I \circ x^{-1}$이므로
$$
(x^{-1})^*(d_x\omega) = d\bigl((x^{-1})^*\omega\bigr)
$$
이다. 오른쪽의 $d$는 $x(U)$에서의 외미분이다.

$(V, y)$도 차트이고 $\omega \in \Omega^k(U \cap V)$라 하자. $\varphi = y \circ x^{-1} : x(U \cap V) \to y(U \cap V)$이면 $(x^{-1})^* = \varphi^*(y^{-1})^*$이므로 [[pullback-commutes-with-exterior-derivative|당김과 외미분의 교환]]의 (2)에 의해
$$
\begin{aligned}
(x^{-1})^*(d_y\omega) &= \varphi^*\,d\bigl((y^{-1})^*\omega\bigr) \\
&= d\bigl(\varphi^*(y^{-1})^*\omega\bigr) \\
&= d\bigl((x^{-1})^*\omega\bigr) \\
&= (x^{-1})^*(d_x\omega)
\end{aligned}
$$
이고 $d_x\omega = d_y\omega$이다. 따라서 $\omega \in \Omega^k(M)$이면 형식 $d_x(\omega|_U)$들은 겹치는 곳에서 같고, 다양체 위의 미분형식의 (6)의 (i)에 의해 하나의 $d\omega \in \Omega^{k+1}(M)$으로 붙는다. 이 $d$는 (1)을 만족한다. (가)와 (나)는 (1)의 식에서 나오고, (다)와 (라)는 차트마다 $(x^{-1})^*$로 옮기면 [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (1)과 (2)이다.

**(꼭 하나라는 것).** $D$가 (가)–(라)를 만족한다고 하자. 먼저 $p$의 열린 근방 $O$에서 $\omega = 0$이면 $(D\omega)_p = 0$이다. $b(p) = 1$이고 $\operatorname{supp} b \subseteq O$인 $b \in C^\infty(M)$을 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (6)으로 잡으면 $b\omega = 0$이므로
$$
0 = D(b\omega) = db \wedge \omega + b\,D\omega
$$
이고, $p$에서 보면 $\omega_p = 0$이므로 $(D\omega)_p = 0$이다. 다음으로 (나)와 (라)에 의해 $D(dg) = 0$이므로 (다)를 거듭 쓰면 $D(dg_1 \wedge \dots \wedge dg_k) = 0$이고
$$
\begin{aligned}
&D(f\,dg_1 \wedge \dots \wedge dg_k) \\
&\ = df \wedge dg_1 \wedge \dots \wedge dg_k
\end{aligned}
$$
이다. 일반의 $\omega$와 $p$에 대하여 다양체 위의 미분형식의 (6)의 (iii)의 $f_I$, $g_i$를 잡으면, 첫째 관찰과 (가)에 의해 $(D\omega)_p$는 $\sum_I df_I \wedge dg_{i_1} \wedge \dots \wedge dg_{i_k}$의 $p$에서의 값이다. 이것은 $D$에 따르지 않는다.

**(2), (4).** (2)는 $O$의 차트가 $M$의 차트이므로 (1)에서 나온다. (4)는 방금 $D = d$에 대하여 보였다.

**(3).** $p \in M$을 잡고, $F(p)$의 열린 근방 $O$에서 $\omega = \sum_I f_I\,dg_{i_1} \wedge \dots \wedge dg_{i_k}$라 하자. 다양체 위의 미분형식의 (4)의 (i)에 의해 $F^{-1}(O)$에서
$$
\begin{aligned}
&F^*\omega = \sum_I (f_I \circ F) \\
&\qquad \cdot d(g_{i_1} \circ F) \wedge \dots \wedge d(g_{i_k} \circ F)
\end{aligned}
$$
이다. 양변에 $d$를 쓰면 (2)와 (4)에 의해 오른쪽은
$$
\begin{aligned}
&\sum_I d(f_I \circ F) \wedge d(g_{i_1} \circ F) \\
&\qquad \wedge \dots \wedge d(g_{i_k} \circ F) \\
&\ = F^*\Bigl(\sum_I df_I \wedge dg_{i_1} \wedge \dots \wedge dg_{i_k}\Bigr)
\end{aligned}
$$
이고, 이것은 $F^{-1}(O)$에서 $F^*(d\omega)$이다.

**(5).** 오른쪽을 $\mathcal{T}(X_0, \dots, X_k)$라 하자. 자리마다 합을 보존하는 것은 분명하다. $f \in C^\infty(M)$이라 하고 $X_a$를 $fX_a$로 바꾸자. $f$가 미분되지 않은 항을 모으면 $f\,\mathcal{T}(X_0, \dots, X_k)$이다. $f$가 미분된 항을 모두 적는다. $i \ne a$마다
$$
A_i = (X_if)\,\omega(X_0, \dots, \widehat{X_i}, \dots, X_k)
$$
로 쓰면 첫째 합에서는 $i \ne a$마다 $(-1)^iA_i$가 나온다. 둘째 합에서는 괄호에 $X_a$가 드는 쌍만 본다.

- $i < a$인 쌍 $(i, a)$에서는 $[X_i, fX_a] = f[X_i, X_a] + (X_if)X_a$이고, 나오는 항은 $(-1)^{i+a}(X_if)$에, 맨 앞에 $X_a$를 놓고 그 뒤에 $X_i$와 $X_a$를 뺀 나머지를 차례로 놓아 $\omega$에 넣은 값을 곱한 것이다. 맨 앞의 $X_a$를 제자리로 옮기려면 $a - 1$개를 지나야 하므로 이것은 $(-1)^{i+a+a-1}A_i = -(-1)^iA_i$이다.
- $a < j$인 쌍 $(a, j)$에서는 $[fX_a, X_j] = f[X_a, X_j] - (X_jf)X_a$이고, $X_a$를 제자리로 옮기려면 $a$개를 지나야 하므로 나오는 항은 $-(-1)^{a+j+a}A_j = -(-1)^jA_j$이다.

그래서 모두 지워지고 $\mathcal{T}$는 자리마다 $C^\infty(M)$ 위에서 선형이다. 다양체 위의 미분형식의 (7)의 (i)에 의해 $\mathcal{T}$는 $(0, k+1)$-텐서장 $\tau$에서 온다. $\tau_p = (d\omega)_p$인지는 기저에서만 보면 되므로 $m \ge 1$이라 하고 $p$를 품는 차트 $(U, x)$를 잡는다. 도함수로 본 벡터장과 리 괄호의 (5)에 의해 $p$의 근방에서 $\frac{\partial}{\partial x_i}$와 같은 $Z_i \in \mathfrak{X}(M)$이 있다. 그 근방에서 $[Z_i, Z_j] = 0$이므로 $i_0, \dots, i_k \in \{1, \dots, m\}$에 대하여
$$
\begin{aligned}
&\mathcal{T}(Z_{i_0}, \dots, Z_{i_k})(p) \\
&\ = \sum_{a=0}^{k} (-1)^a\,(Z_{i_a}h_a)(p), \\
&h_a = \omega(Z_{i_0}, \dots, \widehat{Z_{i_a}}, \dots, Z_{i_k})
\end{aligned}
$$
이다. $(x^{-1})^*$로 $x(U)$에 옮기면 이것은 외미분의 (2)의 (i)에 상수 벡터 $e_{i_0}, \dots, e_{i_k}$를 넣은 식이므로 $(d\omega)_p(Z_{i_0}, \dots, Z_{i_k})$이다.
:::

## 예시와 반례

:::example[각의 형식]
$M = \mathbb{R}^2 - \{0\}$ 위에서
$$
\omega = \frac{x\,dy - y\,dx}{x^2 + y^2}
$$
라 합시다. 극좌표 $x = r\cos\theta$, $y = r\sin\theta$를 차트로 쓸 수 있는 열린집합에서는 $\omega = d\theta$이므로 (2)와 (라)에 의해 그곳에서 $d\omega = 0$입니다. 이런 열린집합이 $M$을 덮으므로 $M$ 전체에서 $d\omega = 0$입니다. 몫의 편도함수를 계산하지 않고 얻었습니다.
:::

:::example[불변 공식을 쓰는 곳]
$\mathbb{R}^3$에서 $\alpha = dz - y\,dx$라 하면 $d\alpha = -dy \wedge dx = dx \wedge dy$입니다. $X = \frac{\partial}{\partial x} + y\frac{\partial}{\partial z}$, $Y = \frac{\partial}{\partial y}$이면 $\alpha(X) = y - y = 0$, $\alpha(Y) = 0$이고 $[X, Y] = -\frac{\partial}{\partial z}$입니다. (5)의 오른쪽은 $-\alpha([X, Y]) = 1$이고, 왼쪽도 $(dx \wedge dy)(X, Y) = 1$입니다. $\alpha$가 $0$이 되는 벡터장 둘의 괄호가 다시 그런지를 $d\alpha$가 알려 줍니다.
:::

:::counterexample[괄호가 든 항을 빼면]
$\mathbb{R}^2$에서 $\omega = dy$, $X = \frac{\partial}{\partial x}$, $Y = x\frac{\partial}{\partial y}$라 합시다. $X(\omega(Y)) - Y(\omega(X)) = X(x) - Y(0) = 1$이지만 $d\omega = 0$입니다. 차이는 $\omega([X, Y]) = \omega\bigl(\frac{\partial}{\partial y}\bigr) = 1$입니다. 괄호가 든 항이 없는 식은 $Y$의 점에서의 값만으로 정해지지 않으므로 형식을 주지 않습니다.
:::

## 확인 질문

:::check[$M$이 $m$차원이고 $\omega \in \Omega^m(M)$이면 $d\omega$는 무엇인가?]
$0$입니다. $d\omega \in \Omega^{m+1}(M) = \{0\}$이기 때문입니다. $m = 0$일 때도 모든 함수 $f$에서 $df = 0$입니다.
:::

:::check[$f \in C^\infty(M)$이고 $\omega \in \Omega^k(M)$, $d\omega = 0$이면 $d(f\omega)$는 무엇인가?]
(다)에 의해 $d(f\omega) = df \wedge \omega$입니다. 일반적으로 $0$이 아닙니다. $\mathbb{R}^2$에서 $f = x$, $\omega = dy$이면 $dx \wedge dy$입니다.
:::
