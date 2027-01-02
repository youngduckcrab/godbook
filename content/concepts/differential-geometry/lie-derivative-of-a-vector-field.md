---
title: 벡터장의 리 미분
title_en: "The Lie Derivative of a Vector Field"
aliases: ["리 미분", "흐름으로 당긴 벡터장", "흐름을 따른 벡터장의 미분", "Lie derivative", "Lie derivative of a vector field"]
kind: theorem
field: differential-geometry
msc: ["58A05", "53C15"]
level: grad
summary: "한 벡터장을 다른 벡터장의 흐름으로 당겨 와 시각으로 미분한 것이 리 괄호와 같음을 증명한다. 모든 시각에서의 미분 공식과 시간에 따르는 벡터장에서의 공식을 얻고, 괄호가 0 인 것과 흐름이 벡터장을 보존하는 것이 같음을 보인다."
requires: [vector-field-as-derivation, flow-on-an-abstract-manifold, isotopy-and-time-dependent-fields, tangent-bundle-of-an-abstract-manifold, differential-and-curves, symmetry-of-mixed-partial-derivatives]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Lie derivative, dg.tex:1239–1341"
    checked: original
    note: "정의 1296–1301행, [X, Y]와 같다는 것 1303–1327행이다. 출처는 완비 벡터장에서 정의하고 함수에 대한 차분으로 증명한다. 이 항목은 완비를 가정하지 않고 차트에서 계산한다."
  - ref: seri-analysis-on-manifolds
    loc: "Normal forms, 4-vectorfields.tex:797–861"
    checked: original
    note: "(1)에 해당하는 식은 797–803행의 연습문제이다. (2)에 해당하는 식은 괄호가 0 인 경우에 818–830행에서 계산하고, 일반의 꼴은 849–861행의 연습문제에 적혀 있다. 흐름을 e^{tX}로 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
벡터장과 리 괄호는 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이고, 흐름 $\theta_t$, 구간 $J_p$, 열린집합 $M_t$는 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 것이다. $M$은 $m$차원 다양체이고 $X, Y \in \mathfrak{X}(M)$이며 $\theta$는 $X$의 흐름이다.

**당긴 벡터장.** $p \in M_t$에서
$$
\begin{aligned}
(\theta_t^*Y)_p &= (d_p\theta_t)^{-1}(Y_{\theta_t(p)}) \\
&= d_{\theta_t(p)}\theta_{-t}(Y_{\theta_t(p)}) \in T_pM
\end{aligned}
$$
로 정한 $M_t$ 위의 벡터장 $\theta_t^*Y$를 $Y$를 $\theta_t$로 **당긴 벡터장**이라 한다.

**리 미분.** $p \in M$에서 $t$를 $(\theta_t^*Y)_p$로 보내는 $J_p \to T_pM$은 매끄럽다. 그 $0$에서의 미분계수
$$
(L_XY)_p = \frac{d}{dt}\Big|_{t=0}(\theta_t^*Y)_p
$$
를 $p$에서의 값으로 갖는 벡터장 $L_XY$를 $X$를 따른 $Y$의 **리 미분**(Lie derivative)이라 한다.

다음이 성립한다.

1. (리 괄호) $L_XY = [X, Y]$이다.
2. (모든 시각에서) 모든 $p \in M$과 $t \in J_p$에서
   $$
   \frac{d}{dt}(\theta_t^*Y)_p = (\theta_t^*[X, Y])_p
   $$
   이다.
3. (보존) 다음 둘은 같다.
   - (i) $[X, Y] = 0$이다.
   - (ii) 모든 실수 $t$와 $p \in M_t$에서 $d_p\theta_t(Y_p) = Y_{\theta_t(p)}$이다.
4. (시간에 따르는 경우) $(X_t)$와 $(Y_t)$가 열린구간 $I$에서 정의된 [[isotopy-and-time-dependent-fields|시간에 따르는 벡터장]]이고 $\varphi_{t,s}$, $J_{s,p}$, $M_{t,s}$가 $(X_t)$의 것이라 하자. $p \in M_{t,s}$에서 $(\varphi_{t,s}^*Y_t)_p = (d_p\varphi_{t,s})^{-1}\bigl(Y_t(\varphi_{t,s}(p))\bigr)$로 쓰고, $(\partial_tY_t)(p)$를 $T_pM$ 안의 곡선 $t \to Y_t(p)$의 미분계수라 하자. 그러면 모든 $(s, p) \in I \times M$과 $t \in J_{s,p}$에서
   $$
   \begin{aligned}
   &\frac{d}{dt}(\varphi_{t,s}^*Y_t)_p \\
   &\quad = \bigl(\varphi_{t,s}^*([X_t, Y_t] + \partial_tY_t)\bigr)_p
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\theta$ be the flow of $X$ and, for $p \in M_t$, let $(\theta_t^*Y)_p = (d_p\theta_t)^{-1}(Y_{\theta_t(p)})$ be the **pull-back** of $Y$. The **Lie derivative** is $(L_XY)_p = \frac{d}{dt}|_{t=0}(\theta_t^*Y)_p$.

1. (Lie bracket) $L_XY = [X, Y]$.
2. (All times) $\frac{d}{dt}(\theta_t^*Y)_p = (\theta_t^*[X, Y])_p$ for $t \in J_p$.
3. (Invariance) $[X, Y] = 0$ exactly when $d_p\theta_t(Y_p) = Y_{\theta_t(p)}$ for all $t$ and $p \in M_t$.
4. (Time-dependent case) For time-dependent fields $X_t$, $Y_t$ and the solutions $\varphi_{t,s}$ of $X_t$, $\frac{d}{dt}(\varphi_{t,s}^*Y_t)_p = (\varphi_{t,s}^*([X_t, Y_t] + \partial_tY_t))_p$.
:::

## 직관

함수 $f$가 $X$를 따라 얼마나 변하는지는 $f(\theta_t(p))$와 $f(p)$를 견주면 됩니다. 벡터장 $Y$에서는 이것이 바로 되지 않습니다. $Y_{\theta_t(p)}$와 $Y_p$는 서로 다른 접공간에 있어서 뺄 수가 없습니다. 그래서 흐름의 미분으로 $Y_{\theta_t(p)}$를 $T_pM$으로 데려온 다음에 뺍니다. 데려오는 데 $\theta_{-t}$를 쓰므로 $X$의 한 점에서의 값만이 아니라 둘레에서의 값이 결과에 들어갑니다.

(1)은 이렇게 얻은 미분이 대수로 정의한 괄호와 같다고 말합니다. 그래서 괄호가 $0$이라는 것은 $X$를 따라 흘러가면서 보아도 $Y$가 변하지 않는다는 뜻입니다. 두 흐름을 번갈아 따라가 처음 자리에서 얼마나 어긋나는지로 괄호를 읽는 방법도 있습니다. 여기서는 흐름 하나만 움직이고 다른 벡터장은 그대로 둔 채 비교합니다.

## 증명

:::idea
(1)은 차트에서 흐름의 이계 편도함수를 계산한다. (2)는 시각을 옮겨 (1)로 보내고, (4)는 $I \times M$으로 옮겨 (2)로 보낸다.
:::

:::hint
$\theta_0$의 미분은 모든 점에서 항등사상이다. $D_u\Theta(-t, \Theta(t, a))$를 $t = 0$에서 미분할 때 둘째 자리의 변화는 무엇을 주는가?
:::

:::proof
$(t, p)$를 $(\theta_t^*Y)_p \in TM$으로 보내는 사상은 차트로 읽으면 흐름의 편도함수와 $Y$의 성분의 곱의 합으로 적히므로 매끄럽다. $p$를 정하면 $T_pM$ 안의 매끄러운 곡선이다.

**(1).** $m = 0$이면 모두 $0$이다. $m \ge 1$이라 하고 $p$를 품는 차트 $(U, x)$에서 $a = x(p)$, $X$와 $Y$의 성분을 $\xi, \eta : x(U) \to \mathbb{R}^m$으로 쓴다. $a$의 근방과 작은 $|t|$에서 흐름을 $x$로 읽은 것을 $\Theta(t, u)$라 하면 $\Theta(0, u) = u$, $\partial_t\Theta(0, u) = \xi(u)$이다. $u$에 대한 전미분을 $D_u$로 쓰면 $(\theta_t^*Y)_p$의 성분은
$$
A(t) = D_u\Theta(-t, \Theta(t, a))\,\eta(\Theta(t, a))
$$
이다. $D_u\Theta(0, u)$는 모든 $u$에서 항등사상이므로 둘째 자리 $\Theta(t, a)$의 변화는 $t = 0$에서의 $D_u\Theta$의 미분에 아무것도 보태지 않는다. 섞인 편도함수의 순서를 바꾸면([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]) $\partial_tD_u\Theta(0, u) = D\xi(u)$이므로
$$
A'(0) = -D\xi(a)\eta(a) + D\eta(a)\xi(a)
$$
이다. 이것의 $k$번째 성분은 $\sum_i(\xi_i\partial_i\eta_k - \eta_i\partial_i\xi_k)(a)$이고, 도함수로 본 벡터장과 리 괄호의 (3)의 (ii)에 의해 $[X, Y]_p$의 성분이다.

**(2).** $t \in J_p$이고 $r = \theta_t(p)$라 하자. $|h|$가 작으면 $p$의 어떤 근방에서 $\theta_{t+h} = \theta_h \circ \theta_t$이므로
$$
\begin{aligned}
(\theta_{t+h}^*Y)_p &= (d_p\theta_t)^{-1}(d_r\theta_h)^{-1}(Y_{\theta_h(r)}) \\
&= (d_p\theta_t)^{-1}\bigl((\theta_h^*Y)_r\bigr)
\end{aligned}
$$
이다. $(d_p\theta_t)^{-1}$은 $h$에 따르지 않는 선형사상이므로, $h = 0$에서 미분하면 (1)에 의해 $(d_p\theta_t)^{-1}([X, Y]_r)$이다.

**(3).** (i)이면 (2)에 의해 $(\theta_t^*Y)_p$는 구간 $J_p$에서 상수이고 $t = 0$에서 $Y_p$이다. (ii)이면 $(\theta_t^*Y)_p = Y_p$이므로 $t = 0$에서 미분해 (1)을 쓴다.

**(4).** $I \times M$ 위에서 $\hat X_{(t,p)} = (1, X_t(p))$, $\hat Y_{(t,p)} = (0, Y_t(p))$로 두고 $\hat X$의 흐름을 $\Theta$라 하자. $\Theta_\tau(s, p) = (s + \tau, \varphi_{s+\tau,s}(p))$이므로 $d_{(s,p)}\Theta_\tau(0, v) = (0, d_p\varphi_{s+\tau,s}(v))$이고
$$
(\Theta_\tau^*\hat Y)_{(s,p)} = \bigl(0,\ (\varphi_{s+\tau,s}^*Y_{s+\tau})_p\bigr)
$$
이다. $M$의 차트에 시각을 첫째 좌표로 더한 차트에서 $X_t$와 $Y_t$의 성분을 $\xi_i$, $\eta_i$라 하면, $[\hat X, \hat Y]$의 시각 성분은 $0$이고 나머지 성분은
$$
\partial_t\eta_k + \sum_{i=1}^{m}(\xi_i\partial_i\eta_k - \eta_i\partial_i\xi_k)
$$
이므로 $[\hat X, \hat Y]_{(t,p)} = (0, ([X_t, Y_t] + \partial_tY_t)(p))$이다. $\hat X$와 $\hat Y$에 (2)를 쓰고 둘째 성분을 읽는다.
:::

## 예시와 반례

:::example[평행이동과 회전]
$\mathbb{R}^2$에서 $X = \frac{\partial}{\partial x_1}$의 흐름은 $\theta_t(x) = (x_1 + t, x_2)$이고 미분은 성분을 그대로 둡니다. 그래서 $(\theta_t^*Y)_p$의 성분은 $Y$의 성분의 $(p_1 + t, p_2)$에서의 값이고, $L_XY$의 성분은 $Y$의 성분의 $x_1$에 대한 편도함수입니다. $Y = x_1\frac{\partial}{\partial x_2} - x_2\frac{\partial}{\partial x_1}$이면 $L_XY = \frac{\partial}{\partial x_2}$입니다.
:::

:::counterexample[$X$에 함수를 곱하면]
$L_{fX}Y = f\,L_XY$는 일반으로 거짓입니다. $\mathbb{R}^2$에서 $X = \frac{\partial}{\partial x_1}$, $Y = \frac{\partial}{\partial x_2}$, $f = x_2$이면 $L_XY = 0$이지만 $L_{fX}Y = -\frac{\partial}{\partial x_1}$입니다. $x_2\frac{\partial}{\partial x_1}$의 흐름은 $(x_1 + tx_2, x_2)$로 평면을 밀어 기울이고, 위로 향한 벡터를 기울이기 때문입니다. $L_XY$는 $X$를 한 점에서만 아는 것으로는 구할 수 없습니다.
:::

## 확인 질문

:::check[$L_XX$는 무엇인가? (3)의 (ii)에서는 어떤 식이 되는가?]
$[X, X] = 0$입니다. (ii)는 $d_p\theta_t(X_p) = X_{\theta_t(p)}$이고, 벡터장의 흐름의 (3)에 있는 식입니다.
:::

:::check[(4)에서 $Y_t = X_t$이면 무엇을 얻는가?]
$[X_t, X_t] = 0$이므로 $\frac{d}{dt}(\varphi_{t,s}^*X_t)_p = (\varphi_{t,s}^*(\partial_tX_t))_p$입니다. $X_t$가 $t$에 따르지 않을 때만 오른쪽이 모든 점에서 $0$입니다.
:::
