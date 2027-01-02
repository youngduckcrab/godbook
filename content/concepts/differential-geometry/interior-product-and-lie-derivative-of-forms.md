---
title: 벡터장 끼워 넣기와 형식의 리 미분
title_en: "Interior Product and Lie Derivative of Forms"
aliases: ["형식의 리 미분", "미분형식의 리 미분", "벡터장을 형식에 끼워 넣기", "벡터장과 형식의 안쪽곱", "contraction with a vector field", "interior product with a vector field", "Lie derivative of a differential form"]
kind: theorem
field: differential-geometry
msc: ["58A10", "53C15"]
level: grad
summary: "형식의 첫 자리에 벡터장을 넣는 연산과, 형식을 벡터장의 흐름으로 당겨 시각으로 미분하는 리 미분을 정의한다. 앞의 것은 부호가 붙은 곱의 미분법을, 뒤의 것은 부호가 없는 곱의 미분법을 만족하고, 리 미분은 외미분과 바꿀 수 있으며 흐름이 형식을 보존하는지를 판정한다는 것을 증명한다."
requires: [differential-form-on-a-manifold, exterior-derivative-on-a-manifold, vector-field-as-derivation, flow-on-an-abstract-manifold, lie-derivative-of-a-vector-field, differential-and-curves, alternating-form, wedge-product, forms-on-r3-and-cross-product, symmetry-of-mixed-partial-derivatives]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "The interior product; Differential forms on manifolds; Lie derivative, 8-differentialforms.tex:230–259, 377–385, 656–786"
    checked: original
    note: "끼워 넣기의 정의 234–244행, 부호가 붙은 곱의 미분법 246–256행이다. 리 미분은 668–674행에서 끼워 넣기와 외미분으로 정의하고, 695–739행의 정리에서 흐름으로 당긴 것의 미분계수와 같음을 보인다. 이 항목은 순서를 바꾸어 흐름으로 정의한다. 리 미분의 곱의 미분법은 682–687행의 연습문제이고, 1-형식에 벡터장을 넣은 함수의 리 미분은 760–763행에 있다."
  - ref: rossetti-differentiable-manifolds
    loc: "Differential Forms; Tangent Bundles, Flows of Vector Fields, Differentiable Manifolds.tex:1107–1160, 1493–1504"
    checked: original
    note: "유클리드 공간에서 끼워 넣기를 정의하고(1107–1116행), 곱의 미분법과 두 번 끼워 넣으면 0이라는 것을 적으며(1130–1160행), 흐름으로 당긴 형식의 미분계수로 리 미분을 정의한다(1493–1498행). 리 미분의 정의가 이 항목과 같은 꼴이다."
  - ref: sadun-differential-forms
    loc: "4장 Integration, 3절, p.31"
    checked: original
    note: "벡터를 첫 자리에 넣는 끼워 넣기의 정의와, 두 벡터를 차례로 넣을 때 순서를 바꾸면 부호가 바뀐다는 것이 있다. 이어지는 Exercise 5와 6은 끼워 넣기와 외미분을 합성해 계산하게 하고, 그 뒤의 글이 둘의 합을 리 미분이라고 부른다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식과 당김은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], $d$는 [[exterior-derivative-on-a-manifold|다양체의 외미분]], 벡터장과 $F$-관련은 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이고, 흐름 $\theta_t$, 구간 $J_p$, 열린집합 $M_t$는 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 것이다. $M$은 $m$차원 다양체이고 $X, Y \in \mathfrak{X}(M)$이며 $\theta$는 $X$의 흐름이다. $\omega \in \Omega^k(M)$이고 $\eta \in \Omega^l(M)$이다.

**끼워 넣기.** $V$가 유한차원 실벡터공간이고 $u \in V$, $\alpha \in \operatorname{Alt}^k(V)$라 하자. $k \ge 1$이면
$$
(u \lrcorner \alpha)(v_2, \dots, v_k) = \alpha(u, v_2, \dots, v_k)
$$
로 정한 $u \lrcorner \alpha \in \operatorname{Alt}^{k-1}(V)$를 $\alpha$에 $u$를 **끼워 넣은 것**(interior product)이라 한다. $k = 1$이면 실수 $\alpha(u)$이다. $k = 0$이면 $u \lrcorner \alpha = 0$으로 둔다. $p$에서의 값이 $X_p \lrcorner \omega_p$인 것을 $X \lrcorner \omega$로 쓴다.

**리 미분.** $t$를 실수라 하면 $\theta_t^*\omega$는 열린집합 $M_t$ 위의 $k$-형식이다. $p \in M$을 고정하면 $t$를 $(\theta_t^*\omega)_p$로 보내는 것은 열린구간 $J_p$에서 유한차원 벡터공간 $\operatorname{Alt}^k(T_pM)$으로 가는 매끄러운 곡선이다. 그 $0$에서의 미분계수
$$
(L_X\omega)_p = \frac{d}{dt}\Big|_{t=0}(\theta_t^*\omega)_p
$$
를 $p$에서의 값으로 갖는 $L_X\omega$를 $X$를 따른 $\omega$의 **리 미분**(Lie derivative)이라 한다. $L_X\omega \in \Omega^k(M)$이다.

다음이 성립한다.

1. (끼워 넣기) $f \in C^\infty(M)$이라 하자.
   - (i) $k \ge 1$이면 $X \lrcorner \omega \in \Omega^{k-1}(M)$이다. $X \lrcorner \omega$는 $X$와 $\omega$ 각각에 대하여 $C^\infty(M)$ 위에서 선형이고, $X \lrcorner df = Xf$이다.
   - (ii) $X \lrcorner (Y \lrcorner \omega) = -\,Y \lrcorner (X \lrcorner \omega)$이고 $X \lrcorner (X \lrcorner \omega) = 0$이다.
   - (iii) 다음 식이 성립한다.
     $$
     \begin{aligned}
     &X \lrcorner (\omega \wedge \eta) \\
     &\ = (X \lrcorner \omega) \wedge \eta \\
     &\quad + (-1)^k\,\omega \wedge (X \lrcorner \eta)
     \end{aligned}
     $$
     $k = 0$이거나 $l = 0$이면 정의되지 않는 차수의 항은 $0$으로 본다.
   - (iv) $F : N \to M$이 매끄럽고 $Z \in \mathfrak{X}(N)$과 $X$가 $F$-관련이면 $Z \lrcorner F^*\omega = F^*(X \lrcorner \omega)$이다.
2. (모든 시각에서) 모든 $p \in M$과 $t \in J_p$에서
   $$
   \frac{d}{dt}(\theta_t^*\omega)_p = \bigl(\theta_t^*(L_X\omega)\bigr)_p
   $$
   이다.
3. (리 미분의 규칙) $L_X$는 $\mathbb{R}$ 위에서 선형이고 $f \in C^\infty(M)$이면 $L_Xf = Xf$이다. 열린집합 $O$에서 $(L_X\omega)|_O = L_{X|_O}(\omega|_O)$이고
   $$
   \begin{aligned}
   L_X(\omega \wedge \eta) &= L_X\omega \wedge \eta \\
   &\quad + \omega \wedge L_X\eta, \\
   L_X(d\omega) &= d(L_X\omega)
   \end{aligned}
   $$
   이다. 특히 $L_X(f\omega) = (Xf)\,\omega + f\,L_X\omega$이고 $L_X(df) = d(Xf)$이다.
4. (벡터장을 넣은 함수) $k \ge 1$이고 $Y_1, \dots, Y_k \in \mathfrak{X}(M)$이면
   $$
   \begin{aligned}
   &X\bigl(\omega(Y_1, \dots, Y_k)\bigr) \\
   &\ = (L_X\omega)(Y_1, \dots, Y_k) \\
   &\quad + \sum_{i=1}^{k} \omega(Y_1, \dots, \\
   &\qquad\qquad\ [X, Y_i], \dots, Y_k)
   \end{aligned}
   $$
   이다. 합의 $i$번째 항은 $Y_i$의 자리에 $[X, Y_i]$를 넣은 것이다.
5. (보존) 다음 둘은 같다.
   - (i) $L_X\omega = 0$이다.
   - (ii) 모든 실수 $t$에서 $\theta_t^*\omega = \omega|_{M_t}$이다.
6. (관련된 벡터장) $F : N \to M$이 매끄럽고 $Z \in \mathfrak{X}(N)$과 $X$가 $F$-관련이면 $L_Z(F^*\omega) = F^*(L_X\omega)$이다.
:::

:::english
Let $X$, $Y$ be vector fields on $M$, $\theta$ the flow of $X$, $\omega \in \Omega^k(M)$ and $\eta \in \Omega^l(M)$. The **interior product** $X \lrcorner \omega$ puts $X$ into the first slot of $\omega$; it is $0$ for $k = 0$. For fixed $p$ the curve $t \to (\theta_t^*\omega)_p$ is smooth on $J_p$, and the **Lie derivative** is $(L_X\omega)_p = \frac{d}{dt}\big|_{t=0}(\theta_t^*\omega)_p$, a smooth $k$-form.

1. (Interior product) $X \lrcorner \omega$ is a smooth form, $C^\infty(M)$-linear in $X$ and in $\omega$, with $X \lrcorner df = Xf$. Two insertions anticommute, $X \lrcorner (X \lrcorner \omega) = 0$, and $X \lrcorner (\omega \wedge \eta) = (X \lrcorner \omega) \wedge \eta + (-1)^k\omega \wedge (X \lrcorner \eta)$. If $Z$ and $X$ are $F$-related, then $Z \lrcorner F^*\omega = F^*(X \lrcorner \omega)$.
2. (All times) $\frac{d}{dt}(\theta_t^*\omega)_p = (\theta_t^*(L_X\omega))_p$ for $t \in J_p$.
3. (Rules) $L_X$ is $\mathbb{R}$-linear and local, $L_Xf = Xf$, $L_X(\omega \wedge \eta) = L_X\omega \wedge \eta + \omega \wedge L_X\eta$ and $L_X(d\omega) = d(L_X\omega)$.
4. (Evaluation) $X(\omega(Y_1, \dots, Y_k)) = (L_X\omega)(Y_1, \dots, Y_k) + \sum_i \omega(Y_1, \dots, [X, Y_i], \dots, Y_k)$.
5. (Invariance) $L_X\omega = 0$ exactly when $\theta_t^*\omega = \omega|_{M_t}$ for all real $t$.
6. (Related fields) If $Z$ and $X$ are $F$-related, then $L_Z(F^*\omega) = F^*(L_X\omega)$.
:::

## 직관

흐름 $\theta_t$는 점을 $t$만큼 흘려보냅니다. 흘러간 곳의 형식을 처음 자리로 당겨 오면 한 접공간 $T_pM$ 위의 교대형식이 시각마다 하나씩 생기고, 이것은 같은 벡터공간 안의 곡선이므로 미분할 수 있습니다. 리 미분은 흐름을 타고 가며 본 형식의 변화율입니다.

흐름이 모든 시각에서 정의되지 않아도 됩니다. $p$를 고정하면 $0$에 가까운 $t$는 모두 $J_p$에 들고, $0$에서의 미분계수에는 그것이면 충분합니다. 다만 $\theta_t^*\omega$를 $M$ 전체의 형식으로 쓸 수는 없고 $M_t$ 위의 형식으로 봅니다.

끼워 넣기는 차수를 하나 낮춥니다. 벡터 하나를 첫 자리에 고정하는 것뿐이므로 미분이 들어 있지 않고, 그래서 $X$에 대해서도 $C^\infty(M)$ 위에서 선형입니다. 리 미분은 $X$의 흐름을 쓰므로 $X$의 점에서의 값만으로는 정해지지 않습니다.

## 증명

:::idea
차트에서 $\theta_t^*\omega$의 계수를 적으면 $(t, p)$의 매끄러운 함수이다. 규칙은 모두 $t$마다 성립하는 당김의 규칙을 $t = 0$에서 미분한 것이다.
:::

:::hint
$s$가 $0$에 가까우면 $p$의 근방에서 $\theta_{t+s} = \theta_s \circ \theta_t$이다. $(\theta_{t+s}^*\omega)_p$를 $(d_p\theta_t)^*$와 $\theta_t(p)$에서의 교대형식으로 적으면 무엇을 $s$로 미분하게 되는가?
:::

:::proof
**(1).** $u \lrcorner \alpha$가 교대형식인 것은 정의에서 나온다. (i) $X \lrcorner \omega$에 벡터장 $Y_2, \dots, Y_k$를 넣은 함수는 $\omega(X, Y_2, \dots, Y_k)$이므로 매끄럽다. $k \ge 2$이면 다양체 위의 미분형식의 (7)의 (iii)에 의해 형식이고, $k = 1$이면 함수 $\omega(X)$이다. 선형성은 점마다 분명하고 $df(X) = Xf$이다. (ii) $k \ge 2$이면 첫째 자리와 둘째 자리를 맞바꾼 것이고, $k \le 1$이면 양변이 $0$이다.

(iii) 점마다 보인다. $V = T_pM$의 기저로 $\mathbb{R}^m$에 옮기면($m \ge 1$) $k, l \ge 1$일 때와 $k = 0$ 또는 $l = 0$일 때 모두 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (3)이다. $k = l = 0$이면 양변이 $0$이고, $m = 0$일 때도 그렇다. (iv) $q \in N$에서 $v_2, \dots, v_k \in T_qN$을 넣으면 왼쪽은 $\omega_{F(q)}(d_qF(Z_q), d_qF(v_2), \dots)$이고 $d_qF(Z_q) = X_{F(q)}$이므로 오른쪽과 같다. $k = 0$이면 양변이 $0$이다.

**(곡선이 매끄럽고 $L_X\omega$가 형식이라는 것).** $m = 0$이면 모든 $\theta_t$가 항등사상이다. $m \ge 1$이라 하고 $p_0 \in M$, $t_0 \in J_{p_0}$을 잡는다. $\theta_{t_0}(p_0)$을 품는 차트 $(U, x)$와 $p_0$을 품는 차트 $(W, y)$를 잡고, $t_0$을 품는 열린구간 $I'$을 잡아 $I' \times W \subseteq \mathcal{D}$이고 $\theta(I' \times W) \subseteq U$이게 $W$를 줄인다. $\mathcal{D}$가 열려 있고 $\theta$가 연속이므로 할 수 있다. $t \in I'$이면 $W$에서
$$
\begin{aligned}
&\theta_t^*\omega = \sum_I (\omega_I \circ \theta_t) \\
&\qquad \cdot d(x_{i_1} \circ \theta_t) \wedge \dots \wedge d(x_{i_k} \circ \theta_t)
\end{aligned}
$$
이다. $d(x_i \circ \theta_t) = \sum_j \frac{\partial (x_i \circ \theta_t)}{\partial y_j}\,dy_j$이므로 $\theta_t^*\omega$의 $y$에 관한 계수 $a_J(t, p)$는 $I' \times W$에서 매끄럽다. 그래서 $p$를 고정한 곡선은 매끄럽고, $t_0 = 0$일 때 $\frac{\partial a_J}{\partial t}(0, p)$가 $L_X\omega$의 계수이므로 $L_X\omega$는 형식이다.

**(2).** $t \in J_p$라 하자. 벡터장의 흐름의 (3)에 의해 $0$에 가까운 $s$에서, $p$의 근방의 점 $q$마다 $\theta_{t+s}(q) = \theta_s(\theta_t(q))$이다. 따라서
$$
(\theta_{t+s}^*\omega)_p = (d_p\theta_t)^*\bigl((\theta_s^*\omega)_{\theta_t(p)}\bigr)
$$
이다. $(d_p\theta_t)^*$는 유한차원 벡터공간 사이의 선형사상이므로 $s = 0$에서 미분하면 $(d_p\theta_t)^*\bigl((L_X\omega)_{\theta_t(p)}\bigr) = (\theta_t^*(L_X\omega))_p$이다.

**(3).** 선형성은 $\theta_t^*$의 선형성을 미분한 것이고, $k = 0$이면 $\theta_t^*f = f \circ \theta_t$이므로 벡터장의 흐름의 (2)에 의해 $L_Xf = Xf$이다. $p \in O$이면 $0$에 가까운 $t$에서 $X|_O$의 흐름은 $p$의 어떤 근방에서 $\theta_t$와 같으므로 국소성이 나온다. 쐐기곱은 두 인수에 대해 선형이므로 $(\theta_t^*\omega)_p \wedge (\theta_t^*\eta)_p$를 $t = 0$에서 미분하면 셋째 식이다.

외미분을 보자. 위의 차트 $(W, y)$와 $t_0 = 0$에서, $t \in I'$이면 $d(\theta_t^*\omega) = \theta_t^*(d\omega)$이고 다양체의 외미분의 (1)에 의해 $W$에서
$$
\theta_t^*(d\omega) = \sum_{J}\sum_{j=1}^{m} \frac{\partial a_J}{\partial y_j}(t, \cdot)\,dy_j \wedge dy_J
$$
이다. $a_J$가 $(t, p)$의 매끄러운 함수이므로 [[symmetry-of-mixed-partial-derivatives|섞인 편도함수의 대칭성]]에 의해 $t$에 관한 편미분과 $y_j$에 관한 편미분을 바꿀 수 있다. $t = 0$에서 미분하면 왼쪽은 $L_X(d\omega)$이고 오른쪽은 $d(L_X\omega)$이다. 마지막 두 식은 $f\omega = f \wedge \omega$와 $L_Xf = Xf$에서 나온다.

**(4).** $p \in M$, $t \in J_p$라 하자. $d_p\theta_t$가 $(\theta_t^*Y_i)_p$를 $(Y_i)_{\theta_t(p)}$로 보내므로
$$
\begin{aligned}
&\omega(Y_1, \dots, Y_k)(\theta_t(p)) \\
&\ = (\theta_t^*\omega)_p\bigl((\theta_t^*Y_1)_p, \dots, (\theta_t^*Y_k)_p\bigr)
\end{aligned}
$$
이다. 오른쪽은 교대형식과 벡터 $k$개에 대하여 각각 선형이다. $t = 0$에서 미분하면 왼쪽은 벡터장의 흐름의 (2)에 의해 $X(\omega(Y_1, \dots, Y_k))(p)$이고, 오른쪽은 [[lie-derivative-of-a-vector-field|벡터장의 리 미분]]의 (1)에 의해 구하는 합이다.

**(5).** (ii)를 $t = 0$에서 미분하면 (i)이다. (i)이면 (2)에 의해 구간 $J_p$에서 곡선 $(\theta_t^*\omega)_p$의 미분계수가 모두 $0$이므로 상수이고, $t = 0$에서의 값이 $\omega_p$이다.

**(6).** $Z$의 흐름을 $\psi$라 하자. 벡터장의 흐름의 (6)에 의해 $q$의 근방의 점 $q'$과 $0$에 가까운 $t$에서 $F(\psi_t(q')) = \theta_t(F(q'))$이므로
$$
(\psi_t^*F^*\omega)_q = (d_qF)^*\bigl((\theta_t^*\omega)_{F(q)}\bigr)
$$
이다. $t = 0$에서 미분한다.
:::

## 예시와 반례

:::example[회전이 보존하는 형식]
$\mathbb{R}^2$에서 $X = -y\frac{\partial}{\partial x} + x\frac{\partial}{\partial y}$라 합시다. (3)에 의해 $L_X(dx) = d(Xx) = -dy$이고 $L_X(dy) = dx$입니다. 그래서
$$
\begin{aligned}
L_X(dx \wedge dy) &= -dy \wedge dy + dx \wedge dx \\
&= 0
\end{aligned}
$$
입니다. $X$의 흐름은 원점을 중심으로 한 회전이고, (5)는 회전이 넓이 형식 $dx \wedge dy$를 보존한다는 말이 됩니다. $dx$ 하나는 보존되지 않습니다.
:::

:::example[완비가 아닌 벡터장]
$\mathbb{R}$에서 $X = x^2\frac{d}{dx}$의 흐름은 $\theta_t(x) = \frac{x}{1 - tx}$이고 $M_t = \{x : tx < 1\}$입니다. $t \ne 0$이면 $M_t$는 $\mathbb{R}$ 전체가 아닙니다. $M_t$에서
$$
\theta_t^*(dx) = \frac{1}{(1 - tx)^2}\,dx
$$
이고, $x$를 고정하고 $t = 0$에서 미분하면 $L_X(dx) = 2x\,dx$입니다. (3)으로 계산한 $d(Xx) = d(x^2)$과 같습니다.
:::

:::counterexample[리 미분은 벡터장의 함수배를 밖으로 내보내지 않는다]
$\mathbb{R}$에서 $X = \frac{d}{dx}$, $f = x$라 하면 $L_X(dx) = d(1) = 0$이지만 $L_{fX}(dx) = d(x) = dx$입니다. $0$에서 $fX$의 값은 $0$인데 $L_{fX}(dx)$의 값은 $0$이 아닙니다. 끼워 넣기에서는 $fX \lrcorner dx = f\,(X \lrcorner dx)$입니다.
:::

## 확인 질문

:::check[$L_X\omega = 0$이고 $L_X\eta = 0$이면 $\omega \wedge \eta$와 $d\omega$의 리 미분은 무엇인가?]
둘 다 $0$입니다. (3)에 의해 $L_X(\omega \wedge \eta) = 0 \wedge \eta + \omega \wedge 0$이고 $L_X(d\omega) = d(0)$입니다.
:::

:::check[$\alpha \in \Omega^1(M)$이고 $f = X \lrcorner \alpha$이면 $X \lrcorner (\alpha \wedge d\alpha)$는 무엇인가?]
(1)의 (iii)에서 $k = 1$이므로 $f\,d\alpha - \alpha \wedge (X \lrcorner d\alpha)$입니다. 둘째 항의 부호는 $\alpha$의 차수가 홀수여서 생깁니다.
:::
