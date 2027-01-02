---
title: 접다발
title_en: "The Tangent Bundle"
aliases: ["추상 다양체의 접다발", "여접다발", "매끄러운 단면", "평행화 가능한 다양체", "tangent bundle", "cotangent bundle", "smooth section", "parallelizable manifold"]
kind: theorem
field: differential-geometry
msc: ["58A05", "55R25"]
level: grad
summary: "접벡터 전체와 여접벡터 전체의 집합이 각각 2m차원 매끄러운 다양체임을 증명한다. 사영이 매끄럽다는 것, 사상의 미분을 모은 사상이 매끄럽다는 것, 단면이 매끄럽다는 것과 성분이 매끄럽다는 것이 같음을 보이고, 접다발이 곱이 되는 조건을 얻는다."
requires: [tangent-space-as-derivations, differential-and-curves, manifold-from-charts, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, dual-space, invertible-linear-maps, adjugate-formula, jacobian-matrix, rules-for-k-times-continuously-differentiable-maps, rn-identifications-and-concatenation, basis, transpose, tangent-bundle-of-a-manifold]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "The tangent bundle, 2-tangentbdl.tex:842–936"
    checked: original
    note: "정의 849–855행, 차원이 두 배인 매끄러운 구조와 사영의 매끄러움 871–928행이다. (1)의 차트가 같다. (2)의 매끄러움은 932–936행의 연습문제이다. 여접다발은 6-cotangentbdl.tex 에서 벡터 다발의 일반론을 세운 뒤에 다룬다. 평행화 가능하다는 말은 5-vectorbdl.tex:57 에서 접다발이 자명하다는 뜻으로 정한다."
  - ref: chua-differential-geometry
    loc: "The tangent bundle, dg.tex:837–928"
    checked: original
    note: "접다발을 877–894행에서 정의한다. 단면이 매끄러운 것을 성분으로 판정하는 것과 (2)의 매끄러움은 914–926행의 설명에 있다."
  - ref: benedetti-differential-topology
    loc: "2.9, p. 58"
    checked: original
    note: "유클리드 공간 안의 다양체에서, 점마다 기저가 되는 단면들이 있는 것을 평행화 가능하다고 하고 그것이 접다발이 곱이 되는 것과 같음을 적는다. (5)와 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
접공간 $T_pM$과 성분 $v^x$는 [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 것이고, 미분 $d_pF$는 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 것이다. $M$, $N$은 차원이 $m$, $n$인 다양체이고, $x \frown y$는 [[rn-identifications-and-concatenation|이어 붙인 벡터]]이다. $T_pM$의 [[dual-space|쌍대공간]]을 $T_p^*M$으로 쓰고 그 원소를 $p$에서의 **여접벡터**라 한다.

**접다발과 여접다발.**
$$
\begin{aligned}
TM &= \{(p, v) : p \in M,\ v \in T_pM\}, \\
T^*M &= \{(p, \alpha) : p \in M,\ \alpha \in T_p^*M\}
\end{aligned}
$$
을 $M$의 **접다발**(tangent bundle)과 **여접다발**(cotangent bundle)이라 한다. 첫째 성분을 주는 사상을 둘 다 $\pi$로 쓰고 사영이라 한다. $M$의 차트 $(U, x)$에 대하여 $p \in U$에서
$$
\begin{aligned}
Tx(p, v) &= x(p) \frown v^x, \\
T^*x(p, \alpha) &= x(p) \frown \alpha^x
\end{aligned}
$$
로 $Tx, T^*x : \pi^{-1}(U) \to \mathbb{R}^{2m}$을 정한다. $\alpha^x$는 $i$번째 성분이 $\alpha\bigl(\frac{\partial}{\partial x_i}\big|_p\bigr)$인 $\mathbb{R}^m$의 벡터이다.

**단면.** $E$가 $TM$이나 $T^*M$이고 $O \subseteq M$이 열린집합일 때, $\pi \circ s$가 포함사상인 함수 $s : O \to E$를 $O$ 위의 **단면**(section)이라 한다. $s(p)$의 둘째 성분을 $s_p$로 쓴다.

다음이 성립한다.

1. (다양체) $TM$과 $T^*M$에는 각각, $M$의 모든 차트 $(U, x)$에서 $(\pi^{-1}(U), Tx)$와 $(\pi^{-1}(U), T^*x)$가 차트인 $2m$차원 매끄러운 구조가 꼭 하나 있다. 사영 $\pi$는 매끄럽고 모든 점에서 미분이 전사이다.
2. (미분을 모은 사상) $F : M \to N$이 매끄러우면 $(p, v)$를 $(F(p), d_pF(v))$로 보내는 $TF : TM \to TN$은 매끄럽다. 항등사상 $i_M$에서 $T(i_M)$은 항등사상이고, 매끄러운 $G : N \to L$에서 $T(G \circ F) = TG \circ TF$이다. $F$가 미분동형이면 $TF$도 그렇다.
3. (열린 부분집합과 곱) $O \subseteq M$이 열린집합이면 $TO$는 $TM$의 열린 부분집합 $\pi^{-1}(O)$와 다양체로서 같다. $(r, w)$를 $\bigl((p, d_r\pi_M(w)), (q, d_r\pi_N(w))\bigr)$, $r = (p, q)$로 보내는 $T(M \times N) \to TM \times TN$은 미분동형이다.
4. (단면의 성분) $s$가 $O$ 위의 $TM$의 단면이라 하자. $s$가 매끄러운 것은 정확히, $O$의 어떤(따라서 모든) 아틀라스의 모든 차트 $(U, x)$에서 $p$를 $(s_p)^x$로 보내는 $U \to \mathbb{R}^m$이 매끄러울 때이다. $T^*M$의 단면에서도 같다. 매끄러운 단면의 합과, 매끄러운 함수를 곱한 것은 매끄럽다. $f \in C^\infty(M)$이면 $p$를 $(p, d_pf)$로 보내는 $T^*M$의 단면은 매끄럽다.
5. (곱이 되는 조건) $m \ge 1$이라 하자. 다음 둘은 같다.
   - (i) $M$ 위의 $TM$의 매끄러운 단면 $s_1, \dots, s_m$이 있어 모든 $p \in M$에서 $(s_1)_p, \dots, (s_m)_p$가 $T_pM$의 기저이다.
   - (ii) 미분동형 $\Phi : M \times \mathbb{R}^m \to TM$이 있어 모든 $p$에서 $a$를 $\Phi(p, a)$의 둘째 성분으로 보내는 것이 동형사상 $\mathbb{R}^m \to T_pM$이고 $\pi(\Phi(p, a)) = p$이다.

   이 조건이 성립하는 $M$을 **평행화 가능**(parallelizable)하다고 한다.
:::

:::english
Write $T_p^*M$ for the dual space of $T_pM$. The **tangent bundle** is $TM = \{(p, v) : v \in T_pM\}$ and the **cotangent bundle** is $T^*M = \{(p, \alpha) : \alpha \in T_p^*M\}$, with projections $\pi$ to $M$. For a chart $(U, x)$ put $Tx(p, v) = x(p) \frown v^x$ and $T^*x(p, \alpha) = x(p) \frown \alpha^x$, where $\alpha^x$ has components $\alpha(\frac{\partial}{\partial x_i}|_p)$. A **section** over an open $O$ is a function $s$ with $\pi \circ s$ the inclusion.

1. (Manifold) $TM$ and $T^*M$ each have exactly one smooth structure of dimension $2m$ for which all $Tx$, respectively all $T^*x$, are charts. The projections are smooth with surjective differentials.
2. (The tangent map) For smooth $F$ the map $TF(p, v) = (F(p), d_pF(v))$ is smooth, $T(G \circ F) = TG \circ TF$, and $TF$ is a diffeomorphism if $F$ is.
3. (Open subsets and products) $TO = \pi^{-1}(O)$ as manifolds for open $O$, and $T(M \times N)$ is diffeomorphic to $TM \times TN$ via the differentials of the projections.
4. (Components of sections) A section of $TM$ or $T^*M$ is smooth exactly when its components are smooth in all charts of one (hence every) atlas. Sums and multiples by smooth functions of smooth sections are smooth, and $p \to (p, d_pf)$ is smooth for $f \in C^\infty(M)$.
5. (Triviality) For $m \ge 1$ the following agree: (i) there are smooth sections $s_1, \dots, s_m$ of $TM$ over $M$ forming a basis at each point; (ii) there is a diffeomorphism $M \times \mathbb{R}^m \to TM$ over $M$ which is a linear isomorphism on each $\{p\} \times \mathbb{R}^m$. Such $M$ is **parallelizable**.
:::

## 직관

점마다 접공간이 하나씩 있습니다. 점이 움직일 때 접벡터가 매끄럽게 변한다는 말을 하려면 이 접공간들을 한 공간 안에 모아야 합니다. 차트 하나 위에서는 접벡터를 점의 좌표 $m$개와 성분 $m$개로 적을 수 있으므로 $2m$개의 수가 됩니다. 차트를 바꾸면 점의 좌표는 $\varphi$로, 성분은 $D\varphi$로 바뀌고 둘 다 매끄럽습니다. $\mathbb{R}^N$ 안의 다양체에서는 [[tangent-bundle-of-a-manifold|접벡터의 집합]]이 $\mathbb{R}^{2N}$의 부분집합이라서 바로 다양체였고, 여기서는 [[manifold-from-charts|차트로 다양체 만들기]]가 그 일을 대신합니다. 모든 차트를 한꺼번에 쓰므로 결과가 아틀라스를 고른 방식에 달려 있지 않습니다.

접다발은 작은 조각 위에서는 늘 곱 $U \times \mathbb{R}^m$처럼 생겼습니다. 전체가 곱인지는 다른 문제이고, (5)는 그것이 모든 점에서 기저를 이루는 벡터장 $m$개를 찾는 문제와 같다고 말합니다.

## 증명

:::idea
좌표 바꾸기는 $u \frown a$를 $\varphi(u) \frown D\varphi(u)a$로 보낸다. 서로 다른 두 점에 붙은 접벡터는 밑의 점을 가르는 차트로 가르고, 같은 점에 붙은 접벡터는 한 차트 안에 함께 든다.
:::

:::hint
여접벡터의 성분은 $\beta$가 $y$에 관한 성분일 때 $\alpha^x = D\varphi(u)^T\beta$로 바뀐다. 이것을 $\beta$에 대해 풀어라.
:::

:::proof
**(1).** 첨자의 집합 $\Lambda$를 $M$의 차트 전체, $\Lambda_0$을 가산 아틀라스로 두고 [[manifold-from-charts|차트로 다양체 만들기]]의 가정을 확인한다. $v \to v^x$와 $\alpha \to \alpha^x$는 $T_pM$과 $T_p^*M$에서 $\mathbb{R}^m$ 위로 가는 동형사상이므로([[dual-space|쌍대공간과 쌍대기저]]의 (2)) $Tx$와 $T^*x$는 단사이고 상은 열린집합 $\{u \frown a : u \in x(U),\ a \in \mathbb{R}^m\}$이다. $\Lambda_0$의 차트의 $\pi^{-1}(U)$들은 $TM$과 $T^*M$을 덮는다. $(V, y)$도 차트이고 $\varphi = y \circ x^{-1}$이면 겹치는 곳의 상은 $u \in x(U \cap V)$인 $u \frown a$ 전체이므로 열린집합이고, 도함수로 정의한 접공간의 (4)에 의해
$$
\begin{aligned}
&(Ty \circ (Tx)^{-1})(u \frown a) \\
&\quad = \varphi(u) \frown D\varphi(u)a
\end{aligned}
$$
이다. 성분은 $\varphi$의 편도함수와 $a_j$의 곱의 합이므로 매끄럽다. 여접벡터에서는 $\alpha\bigl(\frac{\partial}{\partial x_j}\big|_p\bigr) = \sum_i \partial_j\varphi_i(u)\,\alpha\bigl(\frac{\partial}{\partial y_i}\big|_p\bigr)$, 곧 $\alpha^x = J(u)^T\alpha^y$이다. $J(u)$는 $D\varphi(u)$의 [[jacobian-matrix|야코비 행렬]]이고 가역이므로
$$
\begin{aligned}
&(T^*y \circ (T^*x)^{-1})(u \frown b) \\
&\quad = \varphi(u) \frown (J(u)^T)^{-1}b
\end{aligned}
$$
이고, [[adjugate-formula|역행렬의 성분]]은 $J(u)$의 성분의 다항식을 행렬식으로 나눈 것이어서 [[rules-for-k-times-continuously-differentiable-maps|매끄러운 함수]]이므로 매끄럽다.

서로 다른 두 원소의 밑의 점이 같으면 그 점을 품는 차트 하나의 $\pi^{-1}(U)$에 둘 다 든다. 밑의 점 $p \ne q$가 다르면 $M$이 하우스도르프이므로 $p \in U$, $q \in V$, $U \cap V = \emptyset$인 차트가 있고 $\pi^{-1}(U)$와 $\pi^{-1}(V)$는 서로소이다. 그 명제의 (3)의 (i)과 (2)에 의해 구조가 꼭 하나 있다. 차트로 읽은 $\pi$는 $u \frown a$를 $u$로 보내므로 매끄럽고 미분이 전사이다.

**(2).** $F(U) \subseteq V$인 차트 $(U, x)$, $(V, y)$를 잡고 $\hat F = y \circ F \circ x^{-1}$이라 하면 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (2)에 의해
$$
\begin{aligned}
&(Ty \circ TF \circ (Tx)^{-1})(u \frown a) \\
&\quad = \hat F(u) \frown D\hat F(u)a
\end{aligned}
$$
이고, $TF(\pi^{-1}(U)) \subseteq \pi^{-1}(V)$이므로 $TF$는 매끄럽다. 나머지는 연쇄법칙이다.

**(3).** $O$의 차트는 정의역이 $O$에 드는 $M$의 차트이고, $T_pO$와 $T_pM$을 같은 것으로 보면 $Tx$도 같다. $M \times N$의 차트 $x \times y$로 읽으면 진술의 사상은 $(u \frown u') \frown (a \frown a')$를 $(u \frown a) \frown (u' \frown a')$로 보내는, 좌표의 순서를 바꾸는 사상이다.

**(4).** $U \subseteq O$인 차트로 읽으면 $s$는 $u$를 $u \frown (s_{x^{-1}(u)})^x$로 보내는 사상이다. $s(U) \subseteq \pi^{-1}(U)$이므로 $s$가 $U$에서 매끄러운 것은 정확히 성분이 매끄러울 때이다. 합과 함수를 곱한 것은 성분의 합과 곱이다. $d_pf$의 성분은 $\frac{\partial}{\partial x_i}\big|_p(f) = \partial_i(f \circ x^{-1})(x(p))$이므로 매끄럽다.

**(5).** (ii)이면 $s_i(p) = \Phi(p, e_i)$로 둔다. (i)이면 $\Phi(p, a) = \bigl(p, \sum_i a_i(s_i)_p\bigr)$로 둔다. $\Phi$는 전단사이다. 차트 $(U, x)$에서 $i$번째 열이 $(s_i)_{x^{-1}(u)}$의 성분인 행렬을 $S(u)$라 하면, $\Phi$를 $x$와 $Tx$로 읽은 것은 $u \frown a$를 $u \frown S(u)a$로 보내고 역은 $u \frown b$를 $u \frown S(u)^{-1}b$로 보낸다. $S$와 $S^{-1}$의 성분이 매끄러우므로 $\Phi$는 미분동형이다.
:::

## 예시와 반례

:::example[유클리드 공간과 원]
$O \subseteq \mathbb{R}^m$이 열린집합이면 차트 하나 $x$를 항등사상으로 잡은 $Tx$가 $TO$에서 $\mathbb{R}^{2m}$의 열린집합 $\{u \frown a : u \in O\}$ 위로 가는 미분동형입니다. 원 $\mathbb{S}^1$에서는 $z = (\cos t, \sin t)$에 곡선 $s \to (\cos(t + s), \sin(t + s))$의 $0$에서의 속도를 주는 단면이 매끄럽고 $0$이 되지 않으므로, (5)에 의해 $T\mathbb{S}^1$은 $\mathbb{S}^1 \times \mathbb{R}^1$과 미분동형입니다.
:::

:::counterexample[성분이 상수여도 상수인 벡터장이 아니다]
$\mathbb{R}$의 열린집합 $(0, \infty)$에서 $x(t) = te_1$과 $y(t) = t^2e_1$은 차트입니다. $x$에 관한 성분이 늘 $1$인 단면 $s$의 $y$에 관한 성분은 $2t$입니다. 한 차트에서 성분이 상수라는 것은 벡터장의 성질이 아니라 차트와 벡터장의 관계입니다. 매끄럽다는 것은 (4)에 의해 차트에 따르지 않습니다.
:::

## 확인 질문

:::check[$TM$의 차원이 $2m$이면 $T(TM)$의 차원은 얼마인가?]
$TM$이 $2m$차원 다양체이므로 $4m$입니다.
:::

:::check[$m = 0$이면 $TM$과 $T^*M$은 무엇인가?]
$T_pM = \{0\}$이므로 둘 다 $(p, 0)$ 전체이고, $\pi$는 $M$으로 가는 미분동형입니다.
:::
