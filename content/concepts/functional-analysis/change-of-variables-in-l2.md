---
title: 𝐋² 에서의 변수변환
title_en: Change of Variables in L²
aliases: [L² 원소를 미분동형으로 당기기, 평행이동과 늘이기의 연속, change of variables in L², continuity of translations and dilations]
kind: theorem
field: functional-analysis
msc: ["46E30", "26B15"]
level: undergrad
summary: 열린집합 사이의 연속미분가능한 미분동형으로 𝐋² 의 원소를 한쪽에서 다른 쪽으로 옮긴다. 야코비 행렬식의 제곱근을 곱하면 내적까지 지켜지고, 행렬식이 두 양수 사이에 있으면 곱하지 않고도 유계인 전단사가 된다는 것을 보인다. 평행이동과 늘이기가 원소를 연속적으로 움직인다는 것도 증명한다.
requires: [square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, integral-on-an-open-set, change-of-variables-on-open-sets, diffeomorphism-of-open-sets, extension-from-a-dense-subspace, bounded-linear-operator, continuous-on-compact-is-uniformly-continuous, closed-box-in-rn, heine-borel-in-rn, hilbert-space-adjoint, orthogonal-matrix, chain-rule-for-total-derivative, determinant-of-product]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, Theorem 2.2 (p.15)"
    checked: original
    note: "Theorem 2.2 는 소볼레프 공간의 좌표 변환에 관한 정리이고 증명은 다른 책을 가리킨다. 이 항목의 (2)는 그 정리에서 도함수가 없는 경우에 해당한다. 출처는 르베그 적분의 변수변환을 쓰고, 이 항목은 열린집합 위의 리만 적분의 변수변환을 함수가 주는 원소에서 쓴 뒤 조밀성으로 넘긴다."
  - ref: dionne-partial-differential-equations
    loc: "Dense Subsets 절, 보조정리 sob_denselem3 (sobolev.tex:669–682)"
    checked: original
    note: "출처는 W^{k,p} 의 원소를 한 방향으로 조금 평행이동한 것이 유계 열린집합에서 원래의 원소로 수렴한다고 말한다. (4)에서 평행이동의 경우와 같은 종류의 사실이고, (4)는 늘이기도 함께 다루며 ℝⁿ 전체에서 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathcal{R}^2(\Omega)$와 $C_c(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_g$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 것이다. $\Omega$, $\Omega'$은 $\mathbb{R}^n$의 열린집합이고 $T : \Omega \to \Omega'$은 $1$번 연속미분가능한 [[diffeomorphism-of-open-sets|미분동형]]이다. $|\det DT|$는 $x \in \Omega$에서의 값이 $|\det [DT(x)]|$인 함수이다. 이 함수는 연속이고 모든 값이 양수이다.

1. (내적을 지키는 변환) 모든 $f \in \mathcal{R}^2(\Omega')$에 대하여 $(f \circ T)\sqrt{|\det DT|} \in \mathcal{R}^2(\Omega)$이고
   $$
   S_T(J_{\Omega'} f) = J_\Omega\bigl((f \circ T)\sqrt{|\det DT|}\bigr)
   $$
   인 연속 사상 $S_T : \mathbf{L}^2(\Omega') \to \mathbf{L}^2(\Omega)$가 정확히 하나 있다. $S_T$는 내적을 보존하는 선형 전단사이다.
2. (당김) 실수 $m$, $M$이 $0 < m$이고 모든 $x \in \Omega$에서 $m \le |\det [DT(x)]| \le M$을 만족한다고 하자. 모든 $f \in \mathcal{R}^2(\Omega')$에 대하여 $f \circ T \in \mathcal{R}^2(\Omega)$이고
   $$
   T^*(J_{\Omega'} f) = J_\Omega(f \circ T)
   $$
   인 연속 사상 $T^* : \mathbf{L}^2(\Omega') \to \mathbf{L}^2(\Omega)$가 정확히 하나 있다. $T^*v$를 $v$의 $T$에 의한 **당김**(pullback)이라 한다. $T^*$는 선형 전단사이고 모든 $v, w \in \mathbf{L}^2(\Omega')$에서 다음이 성립한다.
   - (i) $m \lVert T^*v \rVert^2 \le \lVert v \rVert^2 \le M \lVert T^*v \rVert^2$이고 $\langle v, w \rangle = \langle \mathsf{M}_{|\det DT|} T^*v, T^*w \rangle$이다.
   - (ii) $T^{-1}$도 이 번호의 가정을 상수 $1/M$, $1/m$으로 만족하고, $(T^*)^{-1} = (T^{-1})^*$이다. $S : \Omega'' \to \Omega$가 같은 종류의 가정을 만족하는 $1$번 연속미분가능한 미분동형이면 $T \circ S$도 그렇고 $(T \circ S)^* = S^*T^*$이다.
   - (iii) $g : \Omega' \to \mathbb{R}$가 유계이고 상자마다 적분가능하면 $g \circ T$도 그렇고 $T^*(\mathsf{M}_g v) = \mathsf{M}_{g \circ T}(T^*v)$이다.
   - (iv) $V \subseteq \Omega$가 열린집합이고 $T_V : V \to T(V)$가 $T$를 제한한 미분동형이면 $\operatorname{res}_V(T^*v) = T_V^*(\operatorname{res}_{T(V)} v)$이다.
   - (v) $N'$이 $\Omega'$에서 뺄 수 있는 집합이면 $T^{-1}(N')$은 $\Omega$에서 뺄 수 있는 집합이고, $f \in \mathcal{R}^2(\Omega' - N')$이면 $f \circ T \in \mathcal{R}^2(\Omega - T^{-1}(N'))$이며 $T^*(J_{\Omega'} f) = J_\Omega(f \circ T)$이다.
3. (아핀 사상) $A$가 가역인 $n \times n$ 행렬이고 $b \in \mathbb{R}^n$이며 모든 $x \in \Omega$에서 $T(x) = Ax + b$이면, $|\det DT|$는 상수 $|\det A|$이고
   $$
   \lVert T^*v \rVert^2 = |\det A|^{-1} \lVert v \rVert^2
   $$
   이다. 특히 $s > 0$이고 $T(x) = sx + b$이면 $\lVert T^*v \rVert = s^{-n/2} \lVert v \rVert$이고, $T$가 평행이동이거나 $A$가 직교행렬이면 $T^*$는 내적을 보존한다.
4. (평행이동과 늘이기의 연속) $s > 0$과 $b \in \mathbb{R}^n$에 대하여 $T_{s,b} : \mathbb{R}^n \to \mathbb{R}^n$을 $T_{s,b}(x) = sx + b$로 정한다. 모든 $u \in \mathbf{L}^2(\mathbb{R}^n)$과 양수 $\varepsilon$에 대하여 양수 $\delta$가 있어, $|s - 1| < \delta$이고 $\lVert b \rVert < \delta$이면 $\lVert T_{s,b}^* u - u \rVert < \varepsilon$이다.

이 항목의 $T^*$는 미분동형 $T$로 정한 당김이고, 힐베르트 공간 사이의 유계 작용소의 [[hilbert-space-adjoint|수반작용소]]가 아니다.
:::

:::english
The notations $\mathcal{R}^2(\Omega)$ and $C_c(\Omega)$ are as in the entry on square-integrable functions on an open set, $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ as in the entry on the space $\mathbf{L}^2$ of an open set, $\operatorname{res}_V$ as in the entry on restriction and extension by zero, and $\mathsf{M}_g$ as in the entry on multiplication by bounded functions. Let $\Omega$, $\Omega'$ be open subsets of $\mathbb{R}^n$ and $T : \Omega \to \Omega'$ a once continuously differentiable diffeomorphism. Let $|\det DT|$ be the function with value $|\det [DT(x)]|$ at $x \in \Omega$. This function is continuous and all its values are positive.

1. (The transformation preserving the inner product) For every $f \in \mathcal{R}^2(\Omega')$ we have $(f \circ T)\sqrt{|\det DT|} \in \mathcal{R}^2(\Omega)$, and there is exactly one continuous map $S_T : \mathbf{L}^2(\Omega') \to \mathbf{L}^2(\Omega)$ with
   $$
   S_T(J_{\Omega'} f) = J_\Omega\bigl((f \circ T)\sqrt{|\det DT|}\bigr).
   $$
   The map $S_T$ is a linear bijection preserving the inner product.
2. (Pullback) Suppose real numbers $m$, $M$ satisfy $0 < m$ and $m \le |\det [DT(x)]| \le M$ for all $x \in \Omega$. For every $f \in \mathcal{R}^2(\Omega')$ we have $f \circ T \in \mathcal{R}^2(\Omega)$, and there is exactly one continuous map $T^* : \mathbf{L}^2(\Omega') \to \mathbf{L}^2(\Omega)$ with
   $$
   T^*(J_{\Omega'} f) = J_\Omega(f \circ T).
   $$
   We call $T^*v$ the **pullback** of $v$ by $T$. The map $T^*$ is a linear bijection, and for all $v, w \in \mathbf{L}^2(\Omega')$ the following hold.
   - (i) $m \lVert T^*v \rVert^2 \le \lVert v \rVert^2 \le M \lVert T^*v \rVert^2$ and $\langle v, w \rangle = \langle \mathsf{M}_{|\det DT|} T^*v, T^*w \rangle$.
   - (ii) $T^{-1}$ also satisfies the assumption of this item, with constants $1/M$, $1/m$, and $(T^*)^{-1} = (T^{-1})^*$. If $S : \Omega'' \to \Omega$ is a once continuously differentiable diffeomorphism satisfying an assumption of the same kind, so does $T \circ S$, and $(T \circ S)^* = S^*T^*$.
   - (iii) If $g : \Omega' \to \mathbb{R}$ is bounded and integrable on every box, so is $g \circ T$, and $T^*(\mathsf{M}_g v) = \mathsf{M}_{g \circ T}(T^*v)$.
   - (iv) If $V \subseteq \Omega$ is open and $T_V : V \to T(V)$ is the diffeomorphism obtained by restricting $T$, then $\operatorname{res}_V(T^*v) = T_V^*(\operatorname{res}_{T(V)} v)$.
   - (v) If $N'$ is a negligible relatively closed subset of $\Omega'$, then $T^{-1}(N')$ is one of $\Omega$, and if $f \in \mathcal{R}^2(\Omega' - N')$, then $f \circ T \in \mathcal{R}^2(\Omega - T^{-1}(N'))$ and $T^*(J_{\Omega'} f) = J_\Omega(f \circ T)$.
3. (Affine maps) If $A$ is an invertible $n \times n$ matrix, $b \in \mathbb{R}^n$, and $T(x) = Ax + b$ for all $x \in \Omega$, then $|\det DT|$ is the constant $|\det A|$ and
   $$
   \lVert T^*v \rVert^2 = |\det A|^{-1} \lVert v \rVert^2.
   $$
   In particular, if $s > 0$ and $T(x) = sx + b$, then $\lVert T^*v \rVert = s^{-n/2} \lVert v \rVert$, and if $T$ is a translation or $A$ is an orthogonal matrix, then $T^*$ preserves the inner product.
4. (Continuity of translations and dilations) For $s > 0$ and $b \in \mathbb{R}^n$ define $T_{s,b} : \mathbb{R}^n \to \mathbb{R}^n$ by $T_{s,b}(x) = sx + b$. For every $u \in \mathbf{L}^2(\mathbb{R}^n)$ and every positive $\varepsilon$ there is a positive $\delta$ such that $\lVert T_{s,b}^* u - u \rVert < \varepsilon$ whenever $|s - 1| < \delta$ and $\lVert b \rVert < \delta$.

The map $T^*$ of this entry is the pullback defined by the diffeomorphism $T$, and it is not the adjoint of a bounded operator between Hilbert spaces.
:::

## 직관

좌표를 바꾸면 함수 $f$는 $f \circ T$가 됩니다. 제곱의 적분은 그대로 옮겨 가지 않습니다. $T$가 부피를 늘이는 곳에서는 넓은 곳의 값을 좁은 곳에서 읽는 셈이므로 그만큼 무게를 실어야 하고, 그 무게가 $|\det DT|$입니다. 무게를 제곱근으로 나누어 두 함수에 하나씩 실으면 내적이 지켜집니다. 이것이 (1)입니다.

미분방정식에서는 무게 없이 $f \circ T$만 쓰는 편이 편할 때가 많습니다. 행렬식이 $0$에 가까워지거나 한없이 커지지만 않으면 노름이 일정한 배율 안에서만 바뀌므로 그래도 됩니다.

(4)는 원소를 조금 밀거나 조금 늘이면 $\mathbf{L}^2$의 거리로도 조금만 움직인다고 말합니다. 연속함수에서는 눈에 보이는 일이고, 다른 원소는 연속함수로 어림하면 됩니다.

## 증명

:::idea
함수가 주는 원소에서는 열린집합 위의 변수 바꾸기가 그대로 등식을 준다. 전단사라는 것은 $T^{-1}$로 같은 일을 하면 된다. (4)는 고른 연속과 조밀성으로 셋으로 나누어 어림한다.
:::

:::hint
$|\det DT^{-1}|$의 $T(x)$에서의 값은 $|\det DT|$의 $x$에서의 값의 역수이다.
:::

:::hint
(4)에서 $|s - 1| \le \frac{1}{2}$이면 $\lVert T_{s,b}^*u \rVert \le 2^{n/2}\lVert u \rVert$이다.
:::

:::proof
제곱적분가능한 함수의 번호를 "제곱 (1)", [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 번호를 "변수 (1)"처럼 적는다. $j = |\det DT|$로 쓴다. 미분동형의 (2)에 의해 $T$는 변수 바꾸기의 가정을 만족한다.

**(1).** $f \in \mathcal{R}^2(\Omega')$이면 변수 (1)에 의해 $f \circ T$는 $\Omega$에서 상자마다 적분가능하고, $\sqrt{j}$는 연속이므로 $Rf = (f \circ T)\sqrt{j}$도 그렇다. 변수 (3)을 $f^2$과 $fg$에 쓰면 $f, g \in \mathcal{R}^2(\Omega')$에서
$$
\begin{aligned}
\int_{\Omega'} fg &= \int_\Omega (f \circ T)(g \circ T)j \\
&= \int_\Omega (Rf)(Rg)
\end{aligned}
$$
이므로 $R : \mathcal{R}^2(\Omega') \to \mathcal{R}^2(\Omega)$는 $\langle \cdot, \cdot \rangle$를 지키는 선형사상이다. 따라서 $J_{\Omega'}f = J_{\Omega'}g$이면 $J_\Omega(Rf) = J_\Omega(Rg)$이고, $J_{\Omega'}f$를 $J_\Omega(Rf)$로 보내는 사상은 조밀한 부분공간 $J_{\Omega'}(\mathcal{R}^2(\Omega'))$에서 정의된 내적을 보존하는 선형사상이다. [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)와 (6)에 의해 이것은 하나뿐인 방법으로 내적을 보존하는 연속인 선형사상 $S_T$로 늘어난다.

$T^{-1}$로 같은 일을 하면 $S_{T^{-1}} : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega')$을 얻는다. 미분동형의 (1)에 의해 $T(x)$에서 $|\det DT^{-1}| = 1/j(x)$이므로, 함수가 주는 원소에서 $S_{T^{-1}}S_T$와 $S_TS_{T^{-1}}$은 항등사상이다. 두 합성은 연속이므로 모든 원소에서 그렇고, $S_T$는 전단사이다.

**(2).** $f \circ T = j^{-1/2} \cdot Rf$이고 $j^{-1/2}$은 연속이며 $m^{-1/2}$ 이하이다. 제곱 (6)의 (iii)에 의해 $f \circ T \in \mathcal{R}^2(\Omega)$이고, $T^* = \mathsf{M}_{j^{-1/2}} \circ S_T$로 두면 $T^*(J_{\Omega'}f) = J_\Omega(f \circ T)$이다. 함수가 주는 원소는 조밀하므로 이런 연속 사상은 하나뿐이다. $\sqrt{j}$도 유계이므로 $\mathsf{M}_{j^{-1/2}}$은 역이 $\mathsf{M}_{\sqrt{j}}$인 전단사이고, $T^*$는 선형 전단사이다.

(i) $S_T v = \mathsf{M}_{\sqrt{j}}T^*v$이므로 곱하는 작용소의 (1)에 의해 $\langle v, w \rangle = \langle \mathsf{M}_{\sqrt{j}}T^*v, \mathsf{M}_{\sqrt{j}}T^*w \rangle = \langle \mathsf{M}_jT^*v, T^*w \rangle$이다. $w = v$로 두고 그 항목의 (3)을 $m \le j \le M$에 쓰면 부등식이 나온다.

(ii) $|\det DT^{-1}|$의 값은 $j$의 값의 역수이므로 $1/M$ 이상 $1/m$ 이하이다. $(f \circ T) \circ T^{-1} = f$이므로 역에 관한 식은 함수가 주는 원소에서 성립하고, 연속이므로 모든 원소에서 성립한다. 합성의 행렬식의 절댓값은 [[chain-rule-for-total-derivative|연쇄법칙]]에 의해 두 행렬식의 절댓값의 곱이므로 두 양수 사이에 있고, $(f \circ T) \circ S = f \circ (T \circ S)$에서 같은 방법으로 마지막 식을 얻는다.

(iii) 변수 (1)에 의해 $g \circ T$는 상자마다 적분가능하다. $(gf) \circ T = (g \circ T)(f \circ T)$이므로 함수가 주는 원소에서 성립하고, 조밀성으로 넘어간다. (iv) $T_V$는 미분동형의 (3)의 (iv)에 의해 미분동형이다. $v = J_{\Omega'}f$이면 두 쪽이 모두 $(f \circ T)|_V$가 주는 원소이다.

(v) 앞부분은 변수 (8)의 (i)을 $T^{-1}$에 쓴 것이다. $N = T^{-1}(N')$이라 하면 $T$는 $\Omega - N$에서 $\Omega' - N'$으로의 미분동형으로 제한되므로 (1)과 (2)의 앞부분에 의해 $f \circ T \in \mathcal{R}^2(\Omega - N)$이고 $m\lVert f \circ T \rVert_{\Omega - N}^2 \le \lVert f \rVert_{\Omega' - N'}^2$이다. $f = \psi$가 $C_c(\Omega' - N')$의 원소이면 $\psi$를 $0$으로 늘린 함수에서 이미 본 식이다. 일반적인 $f$는 제곱 (3)에 의해 그런 $\psi$로 얼마든지 가깝게 어림할 수 있고 두 쪽의 차이는 $2m^{-1/2}\lVert f - \psi \rVert_{\Omega' - N'}$ 이하이므로 같은 식이 성립한다.

**(3).** 변수 (5)에 의해 $j = |\det A|$이고, (2)의 (i)을 $m = M = |\det A|$로 쓴다. $T(x) = sx + b$이면 $|\det A| = s^n$이다. 평행이동과 직교행렬에서는 $|\det A| = 1$이므로 (2)의 (i)의 둘째 식이 내적의 보존이다.

**(4).** 먼저 $u = J_{\mathbb{R}^n}\varphi$이고 $\varphi \in C_c(\mathbb{R}^n)$이 닫힌 공 $C(0, r)$ 밖에서 $0$이라 하자. $|s - 1| \le \frac{1}{2}$이고 $\lVert b \rVert \le 1$이라 하고 $\rho = 2(r + 1)$로 둔다. $\lVert sx + b \rVert \le r$이면 $\lVert x \rVert \le (r + 1)/s \le \rho$이므로 $\varphi \circ T_{s,b}$와 $\varphi$는 모두 $C(0, \rho)$ 밖에서 $0$이다. $\eta > 0$이라 하자. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (2)에 의해, $x \in C(0, \rho)$이고 $\lVert y - x \rVert < \delta'$이면 $|\varphi(y) - \varphi(x)| < \eta$인 $\delta' > 0$이 있다. $x \in C(0, \rho)$이면 $\lVert (sx + b) - x \rVert \le |s - 1|\rho + \lVert b \rVert$이므로, $|s - 1|$과 $\lVert b \rVert$가 $\frac{\delta'}{2(\rho + 1)}$보다 작으면 $|\varphi \circ T_{s,b} - \varphi| < \eta$이다. $C(0, \rho)$는 변의 길이가 $2\rho$인 닫힌 상자에 포함되므로
$$
\lVert T_{s,b}^*u - u \rVert^2 \le \eta^2(2\rho)^n
$$
이고 $\eta$는 아무 양수이므로 결론이 성립한다.

일반적인 $u$와 $\varepsilon > 0$에 대하여 $\lVert u - J_{\mathbb{R}^n}\varphi \rVert < \varepsilon'$인 $\varphi \in C_c(\mathbb{R}^n)$을 잡는다. $|s - 1| \le \frac{1}{2}$이면 (3)에 의해 $\lVert T_{s,b}^*(u - J_{\mathbb{R}^n}\varphi) \rVert \le 2^{n/2}\varepsilon'$이므로
$$
\begin{aligned}
&\lVert T_{s,b}^*u - u \rVert \\
&\quad \le (2^{n/2} + 1)\varepsilon' + \lVert T_{s,b}^*J_{\mathbb{R}^n}\varphi - J_{\mathbb{R}^n}\varphi \rVert
\end{aligned}
$$
이다. $\varepsilon'$을 $(2^{n/2} + 1)\varepsilon' < \frac{\varepsilon}{2}$이도록 잡고 마지막 항을 $\frac{\varepsilon}{2}$보다 작게 하는 $\delta$를 잡는다.
:::

## 예시와 반례

:::example[극좌표]
$\Omega = \{(r, t) : 1 < r < 2,\ 0 < t < 2\pi\}$이고 $T(r, t) = (r\cos t, r\sin t)$라 합시다. $T$는 $\Omega$에서, 고리 $1 < \lVert x \rVert < 2$에서 양의 $x_1$축 위의 선분을 뺀 열린집합 $\Omega'$으로의 미분동형이고 $|\det DT| = r$은 $1$과 $2$ 사이에 있습니다. (2)의 (i)은
$$
\lVert T^*v \rVert^2 \le \lVert v \rVert^2 \le 2\lVert T^*v \rVert^2
$$
입니다. 뺀 선분은 고리에서 뺄 수 있는 집합이므로 고리 전체의 $\mathbf{L}^2$의 원소를 이렇게 옮겨도 잃는 것이 없습니다.
:::

:::example[늘이기]
$\Omega = B(0, 1)$, $\Omega' = B(0, 3)$, $T(x) = 3x$라 하고 $n = 2$라 합시다. $v = J_{\Omega'}1$이면 $\lVert v \rVert^2 = 9\pi$이고 $T^*v = J_\Omega 1$이므로 $\lVert T^*v \rVert^2 = \pi$입니다. (3)의 $|\det A|^{-1} = \frac{1}{9}$과 맞습니다.
:::

:::counterexample[행렬식이 0 에 가까워지는 미분동형]
$\Omega = \Omega' = (0, 1)$이고 $T(x) = x^2$이라 합시다. $T' = 2x$는 $0$ 가까이에서 $0$에 가까워지므로 (2)의 $m$이 없습니다. $f(y) = y^{-1/4}$은 $\int_0^1 y^{-1/2}\,dy = 2$이므로 $\mathcal{R}^2(\Omega')$의 원소이지만 $f \circ T = x^{-1/2}$은 $\mathcal{R}^2(\Omega)$의 원소가 아닙니다. (1)은 이때에도 성립합니다. $(f \circ T)\sqrt{2x} = \sqrt{2}$는 제곱의 적분이 $2$입니다.
:::

:::counterexample[작용소 노름으로는 연속이 아니다]
(4)의 $\delta$는 $u$에 따라 달라집니다. $n = 1$이고 $0 < b < 1$일 때, $(0, b)$의 콤팩트 집합 밖에서 $0$이고 노름이 $1$인 $u = J_{\mathbb{R}}\varphi$를 잡으면 $T_{1,b}^*u$는 $(-b, 0)$에만 놓이므로 $\lVert T_{1,b}^*u - u \rVert = \sqrt{2}$입니다. 아무리 조금 밀어도 어떤 원소는 $\sqrt{2}$만큼 움직입니다.
:::

## 확인 질문

:::check[$T(x) = -x$이고 $\Omega = \Omega' = \mathbb{R}^n$이면 $T^*$는 어떤 작용소인가?]
(3)에서 $A$가 직교행렬이므로 $T^*$는 내적을 보존하고, (2)의 (ii)에 의해 $T^*T^*$는 항등사상입니다. $T^*u = u$인 원소는 짝함수가 주는 원소를 닮은 것이고, 모든 $u$는 $\frac{1}{2}(u + T^*u)$와 $\frac{1}{2}(u - T^*u)$의 합으로 나뉩니다. 두 조각은 서로 직교합니다.
:::

:::check[(4)에서 $\Omega$가 유계인 열린집합이면 왜 그대로 쓸 수 없는가?]
$T_{s,b}(\Omega)$가 $\Omega$와 다르므로 $T_{s,b}^*u$가 $\mathbf{L}^2(\Omega)$의 원소가 아닙니다. $u \in \mathbf{L}^2(\Omega)$를 먼저 $\operatorname{ext}_{\mathbb{R}^n}u$로 늘인 뒤 (4)를 쓰고 다시 $\Omega$로 제한하면 됩니다.
:::
