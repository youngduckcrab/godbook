---
title: 카르탕의 공식
title_en: "Cartan's Formula"
aliases: ["카르탕의 마법 공식", "카르탕 호모토피 공식", "리 미분의 카르탕 공식", "시간에 따르는 형식", "Cartan's magic formula", "Cartan homotopy formula", "time-dependent differential form"]
kind: theorem
field: differential-geometry
msc: ["58A10", "53C15"]
level: grad
summary: "벡터장을 따른 형식의 리 미분이 외미분한 뒤 끼워 넣은 것과 끼워 넣은 뒤 외미분한 것의 합과 같다는 것을 증명한다. 리 미분, 끼워 넣기, 리 괄호 사이의 교환 공식을 얻고, 시간에 따라 변하는 형식을 시간에 따라 변하는 사상으로 당긴 것의 미분계수를 구한다."
requires: [differential-form-on-a-manifold, exterior-derivative-on-a-manifold, interior-product-and-lie-derivative-of-forms, vector-field-as-derivation, lie-derivative-of-a-vector-field, flow-on-an-abstract-manifold, isotopy-and-time-dependent-fields, differential-and-curves, symmetry-of-mixed-partial-derivatives]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Lie derivative, 8-differentialforms.tex:656–786; Divergence with respect to a volume form, 10-integration.tex:637–656"
    checked: original
    note: "출처는 668–674행에서 이 공식의 오른쪽을 리 미분의 정의로 삼고, 695–739행에서 흐름으로 당긴 것의 미분계수와 같음을 완비인 벡터장에 대하여 보인다. 둘이 같다는 내용은 (1)과 같고, 완비가 아니어도 성립한다는 것은 695행의 각주에 있다. 끼워 넣기와의 교환 공식은 780–786행의 연습문제이다. 예시 '부피가 늘어나는 비율'은 10-integration.tex:637–656행의 차트에서 적은 발산의 식과 같은 계산이다."
  - ref: cannas-symplectic-geometry
    loc: "1.4 Moser's Trick, p.11–12; 5.1 Symplectic and Hamiltonian Vector Fields, p.60"
    checked: original
    note: "모저의 방법에서 (3)의 꼴의 식을 쓰는 곳이다. 콤팩트한 다양체와 등위이동의 경우를 쓴다. p.60은 괄호로 끼워 넣는 것을 리 미분과 끼워 넣기의 교환자로 적은 식을 쓴다."
  - ref: rossetti-differentiable-manifolds
    loc: "Tangent Bundles, Flows of Vector Fields, Differentiable Manifolds.tex:1503"
    checked: original
    note: "유클리드 공간에서 (1)의 공식을 증명 없이 적은 곳이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식과 당김은 [[differential-form-on-a-manifold|다양체 위의 미분형식]], $d$는 [[exterior-derivative-on-a-manifold|다양체의 외미분]], 끼워 넣기 $X \lrcorner \omega$와 리 미분 $L_X\omega$는 [[interior-product-and-lie-derivative-of-forms|벡터장 끼워 넣기와 형식의 리 미분]], 리 괄호는 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이다. $M$은 $m$차원 다양체이고 $X, Y \in \mathfrak{X}(M)$, $\omega \in \Omega^k(M)$, $f \in C^\infty(M)$이다.

**시간에 따르는 형식.** $I \subseteq \mathbb{R}$가 공집합이 아닌 열린구간이고 $t \in I$마다 $\omega_t \in \Omega^k(M)$이 있다고 하자. $M$의 어떤 아틀라스의 모든 차트 $(U, x)$에서 계수 $(\omega_t)_J(p)$가 $(t, p) \in I \times U$의 매끄러운 함수이면 $(\omega_t)_{t \in I}$를 **시간에 따르는 형식**이라 한다. 이때 모든 차트에서 그렇다. $p$에서의 값이 $T_pM$ 위의 교대형식의 곡선 $t \to (\omega_t)_p$의 미분계수인 $k$-형식을 $\partial_t\omega_t$로 쓴다.

다음이 성립한다.

1. (카르탕의 공식) 다음 식이 성립한다.
   $$
   L_X\omega = X \lrcorner d\omega + d(X \lrcorner \omega)
   $$
   $k = 0$이면 둘째 항은 $0$이다.
2. (교환 공식) 다음이 성립한다.
   - (i) $L_X(Y \lrcorner \omega) - Y \lrcorner L_X\omega = [X, Y] \lrcorner \omega$이다.
   - (ii) $L_X(L_Y\omega) - L_Y(L_X\omega) = L_{[X, Y]}\omega$이다.
   - (iii) $L_{fX}\omega = f\,L_X\omega + df \wedge (X \lrcorner \omega)$이다. $k = 0$이면 둘째 항은 $0$이다.
3. (시간에 따르는 경우) $(X_t)_{t \in I}$가 [[isotopy-and-time-dependent-fields|시간에 따르는 벡터장]]이고 $(\omega_t)_{t \in I}$가 시간에 따르는 $k$-형식이라 하자. $N$이 다양체이고 $\mathcal{W} \subseteq I \times N$이 열린집합이며, 매끄러운 사상 $\varphi : \mathcal{W} \to M$이 $\varphi_t(q) = \varphi(t, q)$로 쓸 때 모든 $(t, q) \in \mathcal{W}$에서
   $$
   \frac{d}{dt}\varphi_t(q) = X_t(\varphi_t(q))
   $$
   를 만족한다고 하자. 그러면 모든 $(t, q) \in \mathcal{W}$에서
   $$
   \begin{aligned}
   &\frac{d}{dt}(\varphi_t^*\omega_t)_q \\
   &\ = \bigl(\varphi_t^*(L_{X_t}\omega_t + \partial_t\omega_t)\bigr)_q
   \end{aligned}
   $$
   이다. $\varphi_t^*\omega_t$는 열린집합 $\{q : (t, q) \in \mathcal{W}\}$ 위의 형식이다.
   - (i) $s \in I$를 고정하고 $\varphi_t = \varphi_{t,s}$가 $(X_t)$의 것이면, 모든 $p \in M$과 $t \in J_{s,p}$에서 이 식이 성립한다.
   - (ii) $(\varphi_t)_{t \in I}$가 $M$의 등위이동이고 $(X_t)$가 그 벡터장이면, 모든 $t \in I$에서 $M$ 전체에서 이 식이 성립한다.
:::

:::english
Let $X$, $Y$ be vector fields on $M$, $\omega \in \Omega^k(M)$ and $f \in C^\infty(M)$. A **time-dependent form** $(\omega_t)_{t \in I}$ on an open interval $I$ is a family in $\Omega^k(M)$ whose coefficients are smooth in $(t, p)$; $\partial_t\omega_t$ is its pointwise derivative in $t$.

1. (Cartan's formula) $L_X\omega = X \lrcorner d\omega + d(X \lrcorner \omega)$.
2. (Commutation) $L_X(Y \lrcorner \omega) - Y \lrcorner L_X\omega = [X, Y] \lrcorner \omega$, $L_XL_Y\omega - L_YL_X\omega = L_{[X, Y]}\omega$ and $L_{fX}\omega = f\,L_X\omega + df \wedge (X \lrcorner \omega)$.
3. (Time-dependent case) Let $(X_t)$ be a time-dependent vector field, $\mathcal{W} \subseteq I \times N$ open and $\varphi : \mathcal{W} \to M$ smooth with $\frac{d}{dt}\varphi_t(q) = X_t(\varphi_t(q))$. Then $\frac{d}{dt}(\varphi_t^*\omega_t)_q = (\varphi_t^*(L_{X_t}\omega_t + \partial_t\omega_t))_q$ on $\mathcal{W}$. This applies to the maps $\varphi_{t,s}$ of $(X_t)$ for $t \in J_{s,p}$, and to an isotopy with its vector field on all of $M$.
:::

## 직관

리 미분은 흐름으로 정의했으므로 흐름을 풀어야 계산할 수 있을 것처럼 보입니다. 카르탕의 공식은 흐름 없이, 이미 가진 두 연산 $d$와 $X \lrcorner$만으로 리 미분을 적습니다. 두 연산은 각각 부호가 붙은 곱의 미분법을 만족하고, 두 순서로 이어 쓴 것을 더하면 부호가 지워져 부호 없는 곱의 미분법이 됩니다.

쓸모는 닫힌 형식에서 잘 보입니다. $d\omega = 0$이면 $L_X\omega = d(X \lrcorner \omega)$입니다. 흐름을 타고 가며 본 변화가 어떤 형식의 외미분이라는 뜻이고, 그래서 흐름이 $\omega$를 보존하는지는 $X \lrcorner \omega$의 외미분이 $0$인지로 바뀝니다.

(3)은 형식과 벡터장이 함께 변하는 경우입니다. 변화는 두 곳에서 옵니다. 사상이 움직여서 생기는 몫이 $L_{X_t}\omega_t$이고, 형식 자체가 변해서 생기는 몫이 $\partial_t\omega_t$입니다.

## 증명

:::idea
(1)의 양변은 모두 $\mathbb{R}$ 위에서 선형이고 국소적이며, 부호 없는 곱의 미분법을 만족하고 $d$와 바꿀 수 있다. 형식은 점의 근방에서 함수 $f$와 $dg$의 곱의 합이므로 함수에서만 견주면 된다.
:::

:::hint
$P\omega = X \lrcorner d\omega + d(X \lrcorner \omega)$라 하자. $d \circ d = 0$만으로 $P(d\omega) = d(P\omega)$이다. $P(\omega \wedge \eta)$를 펼치면 섞인 네 항이 어떻게 지워지는가?
:::

:::proof
**(1).** $P\omega = X \lrcorner d\omega + d(X \lrcorner \omega)$라 하자. $P$는 선형이고, $O$가 열린집합이면 $(P\omega)|_O$는 $\omega|_O$로 정해진다. 함수 $g$에서는 $Pg = X \lrcorner dg = Xg = L_Xg$이고, $P(d\omega) = d(X \lrcorner d\omega) = d(P\omega)$이다. $\eta \in \Omega^l(M)$이면 다양체의 외미분의 (다)와 벡터장 끼워 넣기와 형식의 리 미분의 (1)의 (iii)에 의해
$$
\begin{aligned}
&X \lrcorner d(\omega \wedge \eta) \\
&\ = (X \lrcorner d\omega) \wedge \eta \\
&\quad + (-1)^{k+1}\,d\omega \wedge (X \lrcorner \eta) \\
&\quad + (-1)^k\,(X \lrcorner \omega) \wedge d\eta \\
&\quad + \omega \wedge (X \lrcorner d\eta), \\
&d\bigl(X \lrcorner (\omega \wedge \eta)\bigr) \\
&\ = d(X \lrcorner \omega) \wedge \eta \\
&\quad + (-1)^{k-1}\,(X \lrcorner \omega) \wedge d\eta \\
&\quad + (-1)^k\,d\omega \wedge (X \lrcorner \eta) \\
&\quad + \omega \wedge d(X \lrcorner \eta)
\end{aligned}
$$
이다. $k = 0$이면 $X \lrcorner \omega$가 든 항은 모두 $0$이고, $l = 0$이면 $X \lrcorner \eta$가 든 항이 그렇다. 더하면 $P(\omega \wedge \eta) = P\omega \wedge \eta + \omega \wedge P\eta$이다.

$p \in M$의 근방에서 $\omega = \sum_I f_I\,dg_{i_1} \wedge \dots \wedge dg_{i_k}$로 적는다. $P$와 $L_X$는 모두 선형이고 국소적이며, 같은 곱의 미분법을 만족하고, 함수 $f_I$에서 같고 $P(dg) = d(Xg) = L_X(dg)$이다. 그러므로 $p$에서 $P\omega = L_X\omega$이다.

**(2).** (i) $k = 0$이면 모든 항이 $0$이다. $k \ge 1$이라 하고 $\theta$를 $X$의 흐름이라 하자. $p \in M$, $t \in J_p$에서 $d_p\theta_t$가 $(\theta_t^*Y)_p$를 $Y_{\theta_t(p)}$로 보내므로
$$
\bigl(\theta_t^*(Y \lrcorner \omega)\bigr)_p = (\theta_t^*Y)_p \lrcorner (\theta_t^*\omega)_p
$$
이다. 오른쪽은 벡터와 교대형식 각각에 대하여 선형이다. $t = 0$에서 미분하면 [[lie-derivative-of-a-vector-field|벡터장의 리 미분]]의 (1)에 의해 $L_X(Y \lrcorner \omega) = [X, Y] \lrcorner \omega + Y \lrcorner L_X\omega$이다.

(ii) (1)을 $Y$에 쓰고 $L_X$가 $d$와 바뀐다는 것과 (i)을 쓰면
$$
\begin{aligned}
&L_X(L_Y\omega) \\
&\ = L_X(Y \lrcorner d\omega) + d\bigl(L_X(Y \lrcorner \omega)\bigr) \\
&\ = Y \lrcorner d(L_X\omega) + [X, Y] \lrcorner d\omega \\
&\quad + d(Y \lrcorner L_X\omega) \\
&\quad + d([X, Y] \lrcorner \omega) \\
&\ = L_Y(L_X\omega) + L_{[X, Y]}\omega
\end{aligned}
$$
이다. (iii) $(fX) \lrcorner \omega = f\,(X \lrcorner \omega)$이고 $k \ge 1$이면 $d(f\,(X \lrcorner \omega)) = df \wedge (X \lrcorner \omega) + f\,d(X \lrcorner \omega)$이므로 (1)에서 나온다. $k = 0$이면 $(fX)\omega = f\,(X\omega)$이다.

**(시간에 따르는 형식의 정의).** 다른 차트의 계수는 $t$에 따르지 않는 매끄러운 함수를 곱해 더한 것이므로 모든 차트에서 매끄럽다. $\partial_t\omega_t$의 계수는 $\frac{\partial}{\partial t}(\omega_t)_J$이므로 $\partial_t\omega_t$는 형식이다.

**(3).** $(t_0, q_0) \in \mathcal{W}$를 잡는다. 차원이 $0$인 다양체의 차트에는 좌표가 없는 것으로 읽는다. $\varphi_{t_0}(q_0)$을 품는 $M$의 차트 $(U, x)$와, $I' \times W \subseteq \mathcal{W}$이고 $\varphi(I' \times W) \subseteq U$인 열린구간 $I' \ni t_0$과 $q_0$의 열린 근방 $W$를 잡는다. $f_{J,t} = (\omega_t)_J$로 쓰면 $W$에서
$$
\begin{aligned}
&\varphi_t^*\omega_t = \sum_J (f_{J,t} \circ \varphi_t) \\
&\qquad \cdot d(x_{j_1} \circ \varphi_t) \wedge \dots \wedge d(x_{j_k} \circ \varphi_t)
\end{aligned}
$$
이다. 인수들을 하나씩 $t$로 미분한다. $f_{J,t}(p)$는 $(t, p)$의 매끄러운 함수이고 곡선 $t \to (t, \varphi_t(q))$의 속도는 $(1, X_t(\varphi_t(q)))$이므로
$$
\begin{aligned}
\frac{d}{dt}f_{J,t}(\varphi_t(q)) &= (\partial_tf_{J,t})(\varphi_t(q)) \\
&\quad + (X_tf_{J,t})(\varphi_t(q))
\end{aligned}
$$
이다. 또 $x_j \circ \varphi_t$는 $(t, q)$의 매끄러운 함수이고 $t$에 관한 편도함수는 $(X_tx_j) \circ \varphi_t$이다. $W$의 차트에서 적으면 [[symmetry-of-mixed-partial-derivatives|섞인 편도함수의 대칭성]]에 의해
$$
\begin{aligned}
\frac{d}{dt}\,d(x_j \circ \varphi_t)_q &= d\bigl((X_tx_j) \circ \varphi_t\bigr)_q \\
&= \bigl(\varphi_t^*(L_{X_t}dx_j)\bigr)_q
\end{aligned}
$$
이다. 마지막 등식은 $L_{X_t}dx_j = d(X_tx_j)$이다. 쐐기곱은 인수마다 선형이므로 이것들을 모으면, $L_{X_t}$의 곱의 미분법에 의해 $\varphi_t^*\omega_t$의 $q$에서의 미분계수는 $\varphi_t^*(\partial_t\omega_t + L_{X_t}\omega_t)$의 $q$에서의 값이다.

(i)은 시간에 따르는 벡터장과 등위이동의 (1)의 (i)에 의해 $\mathcal{W} = \{(t, p) : t \in J_{s,p}\}$가 열린집합이고 $\varphi_{t,s}(p)$가 그 위에서 매끄러우므로 나온다. (ii)는 $\mathcal{W} = I \times M$인 경우이다.
:::

## 예시와 반례

:::example[부피가 늘어나는 비율]
$n \ge 1$이고 $\mathbb{R}^n$에서 $\omega = dx_1 \wedge \dots \wedge dx_n$, $X = \sum_i \xi_i\frac{\partial}{\partial x_i}$라 합시다. $L_X(dx_i) = d\xi_i$를 곱의 미분법에 넣으면
$$
L_X\omega = \Bigl(\sum_{i=1}^{n} \frac{\partial \xi_i}{\partial x_i}\Bigr)\,\omega
$$
입니다. $d\omega = 0$이므로 (1)에 의해 이것은 $d(X \lrcorner \omega)$이기도 합니다. $X = \sum_i x_i\frac{\partial}{\partial x_i}$이면 $L_X\omega = n\,\omega$이고, 흐름 $\theta_t(x) = e^tx$로 직접 당긴 $\theta_t^*\omega = e^{nt}\,\omega$를 $t = 0$에서 미분한 것과 같습니다.
:::

:::example[움직이는 사상과 변하는 형식이 서로 지울 때]
$\mathbb{R}$에서 $X_t = x\frac{d}{dx}$, $\varphi_t(x) = e^tx$, $\omega_t = e^{-t}\,dx$라 합시다. $L_{X_t}\omega_t = e^{-t}\,dx$이고 $\partial_t\omega_t = -e^{-t}\,dx$이므로 (3)의 오른쪽은 $0$입니다. 실제로 $\varphi_t^*\omega_t = e^{-t}\,d(e^tx) = dx$는 $t$에 따르지 않습니다.
:::

:::counterexample[두 항 가운데 하나만으로는 안 된다]
$\mathbb{R}$에서 $X = x\frac{d}{dx}$라 합시다. $\omega = dx$이면 $X \lrcorner d\omega = 0$이고 $L_X\omega = d(X \lrcorner \omega) = dx$입니다. $\omega = x$가 함수이면 $X \lrcorner \omega = 0$이고 $L_X\omega = X \lrcorner d\omega = x$입니다. 더하지 않고 뺀 $X \lrcorner d\omega - d(X \lrcorner \omega)$는 $\omega = dx$에서 $-dx$가 되어 답과 부호가 반대입니다.
:::

## 확인 질문

:::check[$d\omega = 0$이고 $L_X\omega = 0$이면 $X \lrcorner \omega$의 외미분은 무엇인가?]
(1)에 의해 $d(X \lrcorner \omega) = L_X\omega - X \lrcorner d\omega = 0$입니다.
:::

:::check[$L_X\omega = 0$이고 $L_Y\omega = 0$이면 $[X, Y]$의 흐름도 $\omega$를 보존하는가?]
예. (2)의 (ii)에 의해 $L_{[X, Y]}\omega = L_X(0) - L_Y(0) = 0$이고, 리 미분이 $0$인 것은 흐름이 형식을 보존하는 것과 같습니다.
:::
