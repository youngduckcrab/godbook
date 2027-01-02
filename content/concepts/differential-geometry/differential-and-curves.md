---
title: 사상의 미분과 곡선의 속도
title_en: "The Differential and Velocities of Curves"
aliases: ["추상 다양체 사이의 사상의 미분", "다양체 안의 곡선의 속도", "다양체의 역함수 정리", "differential of a smooth map", "velocity of a curve", "inverse function theorem for manifolds"]
kind: theorem
field: differential-geometry
msc: ["58A05", "58C15"]
level: grad
summary: "다양체 사이의 매끄러운 사상은 접벡터를 접벡터로 보낸다. 이 미분의 연쇄법칙과 좌표 표현을 증명하고, 모든 접벡터가 곡선의 속도임을 보이며, 역함수 정리와 곱다양체의 접공간을 얻는다."
requires: [tangent-space-as-derivations, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, jacobian-matrix, total-derivative, chain-rule-for-total-derivative, inverse-function-theorem, k-times-differentiable-inverse-function-theorem, curves-and-mean-value-inequality, isomorphism, linear-map, locally-constant-function, connected-space, zero-derivative-on-connected-open-set, quotient-by-a-free-action, real-projective-space-and-grassmannian]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "The differential of a smooth map, 2-tangentbdl.tex:483–709; Tangent vectors as tangents to curves, 2-tangentbdl.tex:721–840; Inverse function theorem, 3-submanifolds.tex:34–37"
    checked: original
    note: "미분의 정의 491행, 연쇄법칙 512–529행, 좌표 표현 541–557행, 곡선의 속도 731–750행, 두 속도가 같은 조건 773–778행, 모든 접벡터가 속도라는 것 784–799행, 곡선으로 계산하는 미분 819–835행이다. 곱의 접공간은 701행부터의 연습문제이다. 역함수 정리는 진술만 있다."
  - ref: chua-differential-geometry
    loc: "Smooth functions and derivatives, dg.tex:359–543"
    checked: original
    note: "미분의 정의와 연쇄법칙의 증명이 (1)과 같다(437–467행). 좌표 표현은 519–543행이다. 곡선의 속도는 359–367행에서 함수를 곡선을 따라 미분하는 것으로, 474–479행에서 d/dt 의 상으로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T_pM$, 좌표 접벡터, 성분 $v^x$는 [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 것이고, 매끄러운 사상은 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 것이다. $M$, $N$, $L$은 차원이 $m$, $n$, $\ell$인 다양체이다. 그 항목의 예시처럼 $T_a\mathbb{R}^P$를 $\mathbb{R}^P$와, $T_t\mathbb{R}$를 $\mathbb{R}$와 같은 것으로 본다. 곧 $a \in \mathbb{R}^P$는 $g$를 $Dg(\cdot)a$로 보내는 접벡터이다.

**사상의 미분.** $F : M \to N$이 매끄럽고 $p \in M$일 때 $v \in T_pM$과 $g \in C^\infty(N)$에 대하여
$$
(d_pF(v))(g) = v(g \circ F)
$$
로 둔다. $d_pF(v) \in T_{F(p)}N$이고 $d_pF : T_pM \to T_{F(p)}N$은 선형이다. 이것을 $F$의 $p$에서의 **미분**(differential)이라 한다.

**곡선의 속도.** $I \subseteq \mathbb{R}$가 열린구간이고 $\gamma : I \to M$이 매끄러우면 $\gamma$를 $M$의 **매끄러운 곡선**이라 하고, $t \in I$에서의 **속도**를 $\gamma'(t) = d_t\gamma(1) \in T_{\gamma(t)}M$으로 둔다. 곧 $g \in C^\infty(M)$에서 $\gamma'(t)(g) = (g \circ \gamma)'(t)$이다.

다음이 성립한다.

1. (연쇄법칙) 항등사상의 미분은 항등사상이고, $F : M \to N$과 $G : N \to L$이 매끄러우면 $d_p(G \circ F) = d_{F(p)}G \circ d_pF$이다. $F$가 미분동형이면 $d_pF$는 [[isomorphism|동형사상]]이고 역은 $d_{F(p)}(F^{-1})$이다. $O \subseteq M$이 $p$를 품는 열린집합이면 포함사상의 미분은 $T_pO$와 $T_pM$을 같은 것으로 본 그 동형사상이고, $d_p(F|_O) = d_pF$이다.
2. (좌표) $(U, x)$와 $(V, y)$가 $p$와 $F(p)$를 품는 차트이고 $\hat F = y \circ F \circ x^{-1}$이면
   $$
   (d_pF(v))^y = D\hat F(x(p))\,v^x
   $$
   이다. $f : M \to \mathbb{R}$가 매끄러우면 $d_pf(v) = v(f)$이고, $f = (f_1, \dots, f_P) : M \to \mathbb{R}^P$이면 $d_pf(v) = (v(f_1), \dots, v(f_P))$이다. $M \subseteq \mathbb{R}^m$이 열린집합이면 $d_pf = Df(p)$이다.
3. (곡선)
   - (i) $\gamma(t) \in U$이면 $x$에 관한 $\gamma'(t)$의 성분은 $(x \circ \gamma)'(t)$이고, $F : M \to N$이 매끄러우면 $(F \circ \gamma)'(t) = d_{\gamma(t)}F(\gamma'(t))$이다.
   - (ii) 모든 $v \in T_pM$에 대하여 $\gamma(0) = p$이고 $\gamma'(0) = v$인 매끄러운 곡선 $\gamma : (-\varepsilon, \varepsilon) \to M$이 있다.
   - (iii) $\gamma(0) = \delta(0) = p$인 두 곡선에서 $\gamma'(0) = \delta'(0)$인 것은 정확히 $p$를 품는 어떤(따라서 모든) 차트 $x$에서 $(x \circ \gamma)'(0) = (x \circ \delta)'(0)$일 때이다.
4. (역함수 정리) $d_pF$가 동형사상이면 $m = n$이고, $p$를 품는 열린집합 $O$가 있어 $F(O)$는 $N$의 열린집합이며 $F|_O : O \to F(O)$는 미분동형이다. 따라서 $F$가 국소 미분동형인 것은 정확히 모든 $p$에서 $d_pF$가 동형사상일 때이다.
5. (미분이 $0$이면) 모든 $p \in M$에서 $d_pF = 0$이면 $F$는 [[locally-constant-function|국소 상수 함수]]이고, 여기에 더해 $M$이 [[connected-space|연결공간]]이면 $F$는 상수 사상이다.
6. (곱) $p \in M$, $q \in N$이고 $\pi_M$, $\pi_N$이 $M \times N$의 사영이면, $w$를 $(d\pi_M(w), d\pi_N(w))$로 보내는 $T_{(p,q)}(M \times N) \to T_pM \times T_qN$은 동형사상이다. $(v, w)$의 역상은 $d_p\iota_q(v) + d_q\iota^p(w)$이고, 여기서 $\iota_q(p') = (p', q)$, $\iota^p(q') = (p, q')$이다. 그래서 $F : M \times N \to L$이 매끄러우면
   $$
   \begin{aligned}
   &d_{(p,q)}F(v, w) \\
   &\quad = d_p(F \circ \iota_q)(v) \\
   &\qquad + d_q(F \circ \iota^p)(w)
   \end{aligned}
   $$
   이다.
:::

:::english
For a smooth $F : M \to N$ and $p \in M$ the **differential** $d_pF : T_pM \to T_{F(p)}N$ is the linear map with $(d_pF(v))(g) = v(g \circ F)$. We identify $T_a\mathbb{R}^P$ with $\mathbb{R}^P$ and $T_t\mathbb{R}$ with $\mathbb{R}$. For a smooth curve $\gamma : I \to M$ on an open interval the **velocity** is $\gamma'(t) = d_t\gamma(1)$, so that $\gamma'(t)(g) = (g \circ \gamma)'(t)$.

1. (Chain rule) $d_p(G \circ F) = d_{F(p)}G \circ d_pF$; the identity has identity differential; a diffeomorphism has invertible differentials; for open $O \ni p$, $d_p(F|_O) = d_pF$.
2. (Coordinates) With $\hat F = y \circ F \circ x^{-1}$ we have $(d_pF(v))^y = D\hat F(x(p))v^x$. For $f : M \to \mathbb{R}^P$, $d_pf(v) = (v(f_1), \dots, v(f_P))$.
3. (Curves) (i) The components of $\gamma'(t)$ in a chart $x$ are $(x \circ \gamma)'(t)$, and $(F \circ \gamma)'(t) = d_{\gamma(t)}F(\gamma'(t))$. (ii) Every tangent vector is the velocity at $0$ of a smooth curve. (iii) Two curves through $p$ at time $0$ have the same velocity exactly when their derivatives agree in one (hence every) chart.
4. (Inverse function theorem) If $d_pF$ is an isomorphism, then $m = n$ and $F$ restricts to a diffeomorphism from an open neighbourhood of $p$ onto an open subset of $N$.
5. If $d_pF = 0$ for all $p$, then $F$ is locally constant, and constant if $M$ is connected.
6. (Products) The differentials of the projections give an isomorphism $T_{(p,q)}(M \times N) \to T_pM \times T_qN$, and $d_{(p,q)}F(v, w) = d_p(F(\cdot, q))(v) + d_q(F(p, \cdot))(w)$.
:::

## 직관

접벡터가 함수의 변화율을 내놓는 것이라면, 사상 $F$가 접벡터를 옮기는 방법은 하나뿐입니다. $N$의 함수 $g$의 변화율이 필요하면 $g$를 $F$로 끌어와 $M$의 함수 $g \circ F$로 만들고 $v$에게 물으면 됩니다. 이렇게 정의하면 연쇄법칙은 괄호를 옮기는 일이 됩니다. 다만 공짜는 아닙니다. 유클리드 공간의 연쇄법칙은 좌표를 바꾸어도 매끄러움이 그대로라는 곳에서 이미 쓰였습니다.

곡선은 접벡터를 눈으로 보는 방법입니다. 시각 $0$에 $p$를 지나는 두 곡선이 한 차트에서 같은 빠르기로 지나가면 같은 접벡터를 주고, 모든 접벡터가 이렇게 나옵니다. $d_pF$를 계산할 때에도 $v$를 속도로 갖는 편한 곡선을 잡아 $F$로 옮긴 뒤 미분하면 됩니다.

## 증명

:::idea
(1)과 (2)는 정의를 좌표 함수에 적용한 것이다. 나머지는 차트로 읽어 유클리드 공간의 정리로 보낸다.
:::

:::hint
(6)에서 $\pi_M \circ \iota_q$는 항등사상이고 $\pi_N \circ \iota_q$는 상수 사상이다. 두 합성의 미분을 구하라.
:::

:::proof
$v((gh) \circ F) = v((g \circ F)(h \circ F))$에 곱의 미분법을 쓰면 $d_pF(v)$가 $F(p)$에서의 도함수임을 얻는다. $v$에 대해 선형이라는 것은 정의에서 나온다.

**(1).** $h \in C^\infty(L)$이면
$$
\begin{aligned}
&(d_{F(p)}G(d_pF(v)))(h) \\
&\quad = (d_pF(v))(h \circ G) \\
&\quad = v(h \circ G \circ F)
\end{aligned}
$$
이다. 미분동형에 관한 말은 $F^{-1} \circ F$와 $F \circ F^{-1}$에 이것을 쓴 것이다. 포함사상 $j : O \to M$에서 $(d_pj(v))(f) = v(f|_O)$이므로 $d_pj$는 [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 (2)의 동형사상이고, $F|_O = F \circ j$이다.

**(2).** 그 항목의 (3)에 의해 $(d_pF(v))^y$의 $i$번째 성분은 $d_pF(v)(y_i) = v(y_i \circ F)$이고, 이것은 $\sum_j v(x_j)\,\partial_j\hat F_i(x(p))$이다. 이 합은 [[jacobian-matrix|야코비 행렬]]을 $v^x$에 곱한 것의 $i$번째 성분이다. $N = \mathbb{R}^P$에서 $y$를 항등사상으로 잡으면 $v(y_i \circ f) = v(f_i)$이고, $N = \mathbb{R}$에서도 같다. $M \subseteq \mathbb{R}^m$일 때는 $x$도 항등사상으로 잡는다.

**(3).** (i) 성분은 $\gamma'(t)(x_i) = (x_i \circ \gamma)'(t)$이고, 이것은 [[curves-and-mean-value-inequality|곡선의 미분계수]] $(x \circ \gamma)'(t)$의 $i$번째 성분이다. 둘째 식은 (1)이다. (ii) $p$를 품는 차트 $x$를 잡으면 $x(U)$가 열려 있으므로 모든 $|t| < \varepsilon$에서 $x(p) + tv^x \in x(U)$인 $\varepsilon > 0$이 있다. $\gamma(t) = x^{-1}(x(p) + tv^x)$로 두면 (i)에 의해 $\gamma'(0)$의 성분은 $v^x$이다. (iii) (i)에 의해 두 속도의 성분이 같다는 말이고, 성분은 접벡터를 정한다.

**(4).** 차원은 접공간의 차원이므로 $m = n$이다. $m = 0$이면 $O = \{p\}$로 둔다. $m \ge 1$이면 $F(U) \subseteq V$인 차트를 잡는다. (2)에 의해 $D\hat F(x(p))$는 가역이다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)에 의해 $x(p)$를 품는 열린집합 $V_0 \subseteq x(U)$가 있어 $\hat F|_{V_0}$는 단사이고 상이 열린집합이며 $V_0$의 모든 점에서 미분이 가역이다. [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (3)에 의해 그 역함수는 모든 $k$에서 $k$번 연속미분가능하므로 매끄럽다. $O = x^{-1}(V_0)$에서 $F = y^{-1} \circ \hat F \circ x$는 미분동형들의 합성이다. 마지막 문장의 한쪽은 이것이고 다른 쪽은 (1)이다.

**(5).** $p \in M$이라 하고, $F(U) \subseteq V$이고 $x(U)$가 공인 차트를 잡는다. $m = 0$이거나 $n = 0$이면 $\hat F$는 상수이다. 아니면 (2)에 의해 $D\hat F = 0$이므로 $\hat F$는 공 $x(U)$에서 상수이다([[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (1)). 따라서 $F$는 $U$에서 상수이다. $M$이 연결이면 국소 상수 함수는 상수이다.

**(6).** $\pi_M \circ \iota_q$는 항등사상, $\pi_N \circ \iota_q$는 상수 사상이고, $\iota^p$에서는 거꾸로이다. 상수 사상의 미분은 $0$이므로 $d_p\iota_q(v) + d_q\iota^p(w)$는 $(v, w)$로 간다. 곧 진술의 선형사상은 전사이고, 두 공간의 차원이 $m + n$으로 같으므로 동형사상이다. 마지막 식은 역상에 $d_{(p,q)}F$를 적용하고 (1)을 쓴 것이다.
:::

## 예시와 반례

:::example[행렬의 곱의 미분]
$M_{n \times n}(\mathbb{R})$을 벡터공간으로서 다양체로 보고 각 접공간을 $M_{n \times n}(\mathbb{R})$과 같은 것으로 봅니다. $F(A, B) = AB$이면 (6)에 의해 $d_{(A,B)}F(H, K) = HB + AK$입니다. $B$를 정했을 때 $A$에 대해 선형이고 $A$를 정했을 때 $B$에 대해 선형이기 때문입니다.
:::

:::example[구면에서 실사영공간으로 가는 사상]
$q : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$이 $z$를 $[z]$로 보내는 사상이면 모든 $z$에서 $d_zq$는 동형사상입니다. $q$가 국소 미분동형이기 때문입니다([[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (1), (6)). $n \ge 1$이면 $q$는 단사가 아니므로, 미분이 모든 점에서 동형사상이어도 사상이 미분동형이라고 할 수 없습니다.
:::

:::counterexample[동형사상이라는 조건을 뺀 역함수 정리]
$F(t) = t^3$은 $\mathbb{R}$에서 $\mathbb{R}$로 가는 매끄러운 전단사이지만 $d_0F = 0$이고, 역함수는 $0$에서 미분가능하지 않습니다. 매끄러운 전단사가 미분동형인지 보려면 미분을 따로 보아야 합니다.
:::

## 확인 질문

:::check[$F : M \to N$이 매끄럽고 $d_pF$가 전사이면 $m$과 $n$ 사이에 어떤 부등식이 성립하는가?]
$d_pF$는 $m$차원 공간에서 $n$차원 공간 위로 가는 선형사상이므로 $n \le m$입니다.
:::

:::check[$f \in C^\infty(M)$과 곡선 $\gamma$에서 $d_{\gamma(t)}f(\gamma'(t))$는 무엇인가?]
(2)와 속도의 정의에 의해 $\gamma'(t)(f) = (f \circ \gamma)'(t)$, 곧 곡선을 따라 잰 $f$의 변화율입니다.
:::
