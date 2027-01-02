---
title: 헬름홀츠–르레 분해
title_en: The Helmholtz–Leray Decomposition
aliases: [르레 사영, 헬름홀츠 분해, 헬름홀츠–호지 분해, Leray projection, Helmholtz decomposition, Helmholtz–Hodge decomposition]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "46C05"]
level: grad
summary: "벡터장을 발산이 없고 벽을 뚫지 않는 부분과 기울기로 직교하게 나눈다. 앞부분을 꺼내는 직교사영이 르레 사영이고, 기울기 부분은 노이만 문제의 해이다. 르레 사영이 경계에서 0 인 벡터장을 경계에서 0 인 벡터장으로 보내지 않는다는 것을 원판의 예로 확인한다."
requires: [solenoidal-spaces, divergence-and-the-inf-sup-condition, characterization-of-solenoidal-spaces, orthogonal-decomposition-of-a-hilbert-space, sobolev-space-h1, sobolev-space-h1-zero, l2-space-of-an-open-set, bounded-domain-with-smooth-boundary, connected-space, divergence-theorem-on-smooth-domains, approximation-on-smooth-domains, weak-derivatives-of-classical-functions, neumann-and-robin-problems-in-weak-form]
proof: full
sources:
  - ref: ozanski-pooley-leray-review
    loc: "2.1절, 정리 2.2 뒤의 설명 (p.16)"
    checked: original
    note: "출처는 전체 공간에서, 힘에서 압력의 기울기를 빼는 것을 약하게 발산이 없는 벡터장의 공간으로의 사영으로 설명하고 르레 사영이라는 이름을 적는다. 유계 영역에서의 정의와 (1)–(4)의 증명, 원판의 예는 이 사이트에서 썼다."
  - ref: rosilho-de-souza-projection-methods
    loc: "2장, 식 (2.22)–(2.27)과 그 둘레의 글 (p.16)"
    checked: original
    note: "출처는 단순연결 영역의 벡터장이 발산이 없는 부분과 기울기로 나뉜다는 것을 투영법의 배경으로 인용하고, 푸아송 방정식을 풀어 기울기를 뺀다고 적는다. 경계 조건은 법선 방향의 미분이 0 이라는 것이고, 이 항목의 (2)는 이런 노이만 문제의 약한 꼴이다. 고친 속도의 접선 성분은 벽의 조건에서 벗어난다는 말도 있으며, (4)는 그런 일이 생기는 예이다. 분해의 증명은 싣지 않고 다른 문헌을 가리킨다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이다. $H$, $V$와 그 두 틀 (D), (P), 벡터장의 원소에 대한 표기는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]], 사슬 영역은 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]], $\mathbf{H}^1(\Omega)$와 $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]와 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다.

**르레 사영.** 어느 틀에서든 $H$는 $\mathbf{L}^2(\Omega)^n$의 닫힌 부분공간이다. $\mathbf{L}^2(\Omega)^n$에서 $H$로의 [[orthogonal-decomposition-of-a-hilbert-space|직교사영]]을 $\mathbb{P}$로 쓰고 **르레 사영**(Leray projection)이라 한다. 이 글자는 사영공간이나 소체를 나타내는 데 쓰는 같은 모양의 글자와 관계가 없다.

(1)과 (2)에서 $\Omega$는 사슬 영역이고 $H = H(\Omega)$이다. 다음이 성립한다.

1. (분해) 모든 $v \in \mathbf{L}^2(\Omega)^n$에 대하여
   $$
   v = \mathbb{P}v + \mathsf{D}q
   $$
   이고 $\langle q, J_\Omega1 \rangle = 0$인 $q \in \mathbf{H}^1(\Omega)$가 정확히 하나 있다. $w \in H(\Omega)$, $q' \in \mathbf{H}^1(\Omega)$이고 $v = w + \mathsf{D}q'$이면 $w = \mathbb{P}v$이고 $q' - q$는 상수함수가 주는 원소이다. 또
   $$
   \lVert v \rVert^2 = \lVert \mathbb{P}v \rVert^2 + \lVert \mathsf{D}q \rVert^2
   $$
   이다.
2. (노이만 문제) (1)의 $q$는 $\langle q, J_\Omega1 \rangle = 0$이고 모든 $\eta \in \mathbf{H}^1(\Omega)$에서
   $$
   \langle \mathsf{D}q, \mathsf{D}\eta \rangle = \langle v, \mathsf{D}\eta \rangle
   $$
   인 $\mathbf{H}^1(\Omega)$의 원소이고, 이런 원소는 이것 하나이다. $\Omega$가 [[connected-space|연결]]이고 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이며 $\hat{n}$이 바깥쪽 단위법벡터이고, $v$가 성분이 $C^1(\overline{\Omega})$의 원소인 벡터장 $v_0$이 주는 원소라 하자. $q_0 \in C^1(\overline{\Omega})$이 $\Omega$에서 두 번 연속미분가능하고
   $$
   \begin{aligned}
   \operatorname{lap} q_0 &= \operatorname{div} v_0 \ (\Omega\text{에서}), \\
   \langle \operatorname{grad} q_0, \hat{n} \rangle &= \langle v_0, \hat{n} \rangle \ (\partial\Omega\text{에서})
   \end{aligned}
   $$
   이면 $\mathbb{P}v = J_\Omega(v_0 - \operatorname{grad} q_0)$이다.
3. (사영의 성질) 어느 틀에서든 $\mathbb{P}$는 선형이고 $\mathbb{P}\mathbb{P} = \mathbb{P}$이며, 모든 $v, w \in \mathbf{L}^2(\Omega)^n$에서 $\langle \mathbb{P}v, w \rangle = \langle v, \mathbb{P}w \rangle$, $\lVert \mathbb{P}v \rVert \le \lVert v \rVert$이다. $\mathbb{P}v = v$인 것은 정확히 $v \in H$일 때이다. (D)에서는 모든 $q \in \mathbf{H}^1(\Omega)$, (P)에서는 모든 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$에서 $\mathbb{P}\mathsf{D}q = 0$이다. 상수 벡터장이 주는 원소는 두 틀 모두에서 $\mathbb{P}$에 의해 $0$으로 간다.
4. (경계에서 0 이라는 성질은 지켜지지 않는다) $n = 2$이고 $\Omega$가 단위원판이라 하자. $v$가 벡터장 $(2(1 - |x|^2), 0)$이 주는 원소이면 $v \in \mathbf{H}^1_0(\Omega)^2$이지만, $\mathbb{P}v$는
   $$
   \begin{aligned}
   w(x) = \Bigl(&\frac{1 - |x|^2}{2} - x_2^2, \\
   &x_1x_2\Bigr)
   \end{aligned}
   $$
   가 주는 원소이고 $\mathbb{P}v \notin \mathbf{H}^1_0(\Omega)^2$이다.
:::

:::english
Let $n \in \{2, 3\}$. In either frame (D) or (P), $H$ is a closed subspace of $\mathbf{L}^2(\Omega)^n$. The orthogonal projection of $\mathbf{L}^2(\Omega)^n$ onto $H$ is written $\mathbb{P}$ and called the Leray projection. In (1) and (2) $\Omega$ is a chain domain and $H = H(\Omega)$.

1. (Decomposition) For every $v \in \mathbf{L}^2(\Omega)^n$ there is exactly one $q \in \mathbf{H}^1(\Omega)$ with $v = \mathbb{P}v + \mathsf{D}q$ and $\langle q, J_\Omega1 \rangle = 0$. If $v = w + \mathsf{D}q'$ with $w \in H(\Omega)$ and $q' \in \mathbf{H}^1(\Omega)$, then $w = \mathbb{P}v$ and $q' - q$ is given by a constant. Moreover $\lVert v \rVert^2 = \lVert \mathbb{P}v \rVert^2 + \lVert \mathsf{D}q \rVert^2$.
2. (Neumann problem) The $q$ of (1) is the only element of $\mathbf{H}^1(\Omega)$ with $\langle q, J_\Omega1 \rangle = 0$ and $\langle \mathsf{D}q, \mathsf{D}\eta \rangle = \langle v, \mathsf{D}\eta \rangle$ for all $\eta \in \mathbf{H}^1(\Omega)$. Let $\Omega$ be connected with smooth boundary and outward unit normal $\hat{n}$, and let $v$ be given by a vector field $v_0$ with components in $C^1(\overline{\Omega})$. If $q_0 \in C^1(\overline{\Omega})$ is twice continuously differentiable in $\Omega$, $\operatorname{lap} q_0 = \operatorname{div} v_0$ in $\Omega$ and $\langle \operatorname{grad} q_0, \hat{n} \rangle = \langle v_0, \hat{n} \rangle$ on $\partial\Omega$, then $\mathbb{P}v = J_\Omega(v_0 - \operatorname{grad} q_0)$.
3. (Properties of the projection) In either frame $\mathbb{P}$ is linear, $\mathbb{P}\mathbb{P} = \mathbb{P}$, $\langle \mathbb{P}v, w \rangle = \langle v, \mathbb{P}w \rangle$ and $\lVert \mathbb{P}v \rVert \le \lVert v \rVert$. We have $\mathbb{P}v = v$ exactly when $v \in H$. Also $\mathbb{P}\mathsf{D}q = 0$ for every $q \in \mathbf{H}^1(\Omega)$ in frame (D) and every $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$ in frame (P). Constant vector fields are mapped to $0$ in both frames.
4. (Vanishing on the boundary is not preserved) Let $n = 2$ and let $\Omega$ be the unit disc. If $v$ is given by $(2(1 - |x|^2), 0)$, then $v \in \mathbf{H}^1_0(\Omega)^2$, while $\mathbb{P}v$ is given by $w(x) = \bigl(\frac{1 - |x|^2}{2} - x_2^2,\ x_1x_2\bigr)$ and $\mathbb{P}v \notin \mathbf{H}^1_0(\Omega)^2$.
:::

## 직관

유체에 힘을 주면 힘의 일부는 흐름을 만들고 나머지는 압력에 막힙니다. 어느 만큼이 흐름이 될까요? 부피를 지키며 벽을 뚫지 않는 움직임만 가능하므로, 힘에서 그런 움직임에 해당하는 부분을 떼어 낸 것이 답입니다. 르레 사영이 하는 일이 이것이고, 떼어 내고 남은 기울기가 압력의 기울기입니다.

계산은 푸아송 방정식 하나입니다. $v = w + \operatorname{grad} q$에 발산을 취하면 $\operatorname{lap} q = \operatorname{div} v$이고, 벽에서 $w$가 벽과 나란해야 하므로 $q$의 법선 방향의 도함수는 $v$의 것과 같아야 합니다. 이것이 (2)의 노이만 문제이고, [[neumann-and-robin-problems-in-weak-form|매끄러운 영역의 노이만 문제와 로뱅 문제]]에서 푼 것과 같은 꼴입니다.

벽에 나란한 방향으로는 아무 조건도 줄 수 없습니다. 노이만 문제의 해 $q$는 이미 정해졌으므로, 벽을 따라 $q$가 변하는 만큼 $w$는 벽에서 미끄러집니다. 그래서 처음에 벽에서 멈춰 있던 벡터장도 사영한 뒤에는 미끄러질 수 있습니다. (4)가 그 예입니다. 벽이 있는 영역에서 $\mathbb{P}$와 라플라시안의 순서를 마음대로 바꿀 수 없는 까닭이 여기에 있고, 속도를 사영으로 고치는 수치 방법이 벽 가까이에서 오차를 남기는 까닭도 같습니다.

## 증명

:::idea
$H(\Omega)$의 직교 여공간이 기울기 전체라는 것을 알고 있으므로 (1)은 직교분해이다. (2)는 그것을 $\mathsf{D}\eta$와의 내적으로 적은 것이다. (4)에서는 $q$를 삼차다항식으로 찾아 놓고 검산한다.
:::

:::hint
(4)에서 $q = x_1(a + b|x|^2)$으로 두고 $\operatorname{lap} q = \operatorname{div} v$와 경계 조건에서 $a$, $b$를 정해 보세요.
:::

:::proof
**1의 증명.** 힐베르트 공간의 직교분해의 (2)와 [[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (2)에 의해 $v - \mathbb{P}v \in H(\Omega)^\perp$는 어떤 $q_1 \in \mathbf{H}^1(\Omega)$의 $\mathsf{D}q_1$이다. $q_1$에서 상수함수가 주는 원소를 빼어 $\langle q, J_\Omega1 \rangle = 0$인 $q$를 얻는다. $v = w + \mathsf{D}q'$이 (1)의 말과 같으면 직교분해의 유일성에서 $w = \mathbb{P}v$, $\mathsf{D}q' = \mathsf{D}q$이고, 하한-상한 조건 항목의 (4)에 의해 $q' - q$는 상수함수가 주는 원소이다. $q'$도 $J_\Omega1$과 직교하면 그 상수는 $0$이다. 마지막 식은 힐베르트 공간의 직교분해의 (3)의 (iv)이다.

**2의 증명.** $\langle \mathbb{P}v, \mathsf{D}\eta \rangle = 0$이므로 (1)의 $q$는 식을 만족한다. 두 원소가 모두 만족하면 그 차 $d$는 $\eta = d$에서 $\lVert \mathsf{D}d \rVert^2 = 0$이므로 상수함수가 주는 원소이고, $J_\Omega1$과 직교하므로 $0$이다.

뒷부분에서 $w_0 = v_0 - \operatorname{grad} q_0$으로 두자. $w_0$은 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하며 $\operatorname{div} w_0 = 0$이다. $\eta \in C_c^\infty(\mathbb{R}^n)$이면 $\operatorname{div}(\eta w_0) = \langle \operatorname{grad}\eta, w_0 \rangle$는 유계이므로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)에 의해
$$
\begin{aligned}
&\int_\Omega\langle w_0, \operatorname{grad}\eta \rangle \\
&\quad = \int_{\partial\Omega}\eta\,\langle w_0, \hat{n} \rangle\,d\sigma = 0
\end{aligned}
$$
이다. [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (1)에 의해 모든 $q' \in \mathbf{H}^1(\Omega)$에서 $\langle J_\Omega w_0, \mathsf{D}q' \rangle = 0$이므로 공간 H 와 V 의 특징의 (2)에 의해 $J_\Omega w_0 \in H(\Omega)$이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)에 의해 $J_\Omega\operatorname{grad} q_0 = \mathsf{D}J_\Omega q_0$이므로 (1)의 유일성을 쓴다.

**3의 증명.** $\mathbb{P}v = v$와 $v \in H$가 같다는 것은 직교사영의 정의에서, 앞의 식들은 힐베르트 공간의 직교분해의 (3)에서 나온다. $\mathsf{D}q$가 $H$와 직교한다는 것은 발산이 없는 벡터장의 공간 항목의 (3)이다. (D)에서 상수 벡터장은 일차함수의 기울기이다. (P)에서 상수 벡터장이 주는 원소는 그 항목의 (4)의 (ii)에 의해 $H_{\mathrm{per}}$와 직교한다.

**4의 증명.** $v$의 첫째 성분은 단위원 위에서 $0$이고 $\mathbb{R}^2$에서 매끄러운 함수의 제한이다. 실수 $\delta > 0$에 대하여 $\theta_\delta(s)$를 $s \le \delta$에서 $0$, $s \ge \delta$에서 $(s - \delta)^2/s$로 정하면 연속미분가능하고, $h = 2(1 - |x|^2)$에 대하여 $\theta_\delta(h) \in C_c^1(\Omega)$이다. $0 \le s - \theta_\delta(s) \le 2\delta$이고, $0 \le 1 - \theta_\delta'(s) \le 1$이며 $s \ge \delta$에서 $1 - \theta_\delta'(s) = \delta^2/s^2$이다. $\{h < \sqrt{\delta}\}$의 넓이는 $\delta \to 0$일 때 $0$으로 가고 나머지에서 $1 - \theta_\delta'(h) \le \delta$이므로, $\theta_\delta(h)$가 주는 원소는 $\mathbf{H}^1(\Omega)$에서 $v$의 첫째 성분으로 수렴한다. 공간 𝐇¹₀(Ω) 의 (1)에 의해 $v \in \mathbf{H}^1_0(\Omega)^2$이다.

$q_0 = \frac{1}{2}x_1(3 - |x|^2)$으로 두면
$$
\operatorname{grad} q_0 = \Bigl(\frac{3 - |x|^2}{2} - x_1^2,\ -x_1x_2\Bigr)
$$
이고, $\operatorname{lap} q_0 = -4x_1 = \partial_1\bigl(2(1 - |x|^2)\bigr)$이다. $|x| = 1$에서 $\langle \operatorname{grad} q_0, x \rangle = x_1(1 - x_1^2 - x_2^2) = 0$이고 $v$의 벡터장도 $0$이므로 (2)의 조건이 모두 성립한다. 따라서 $\mathbb{P}v$는
$$
\begin{aligned}
&\bigl(2(1 - |x|^2), 0\bigr) - \operatorname{grad} q_0 \\
&\ = \Bigl(\frac{1 - 3|x|^2}{2} + x_1^2,\ x_1x_2\Bigr)
\end{aligned}
$$
가 주는 원소이고, $x_1^2 = |x|^2 - x_2^2$을 넣으면 이것은 $w$이다.

$J_\Omega w_1 \in \mathbf{H}^1_0(\Omega)$라면 공간 𝐇¹₀(Ω) 의 (5)에 의해 $\int_\Omega x_2\,\partial_2w_1 = -\int_\Omega w_1$이어야 한다. $\partial_2w_1 = -3x_2$이고 $\int_\Omega x_2^2 = \pi/4$이므로 왼쪽은 $-3\pi/4$이다. 오른쪽은 $-\bigl(\frac{\pi}{4} - \frac{\pi}{4}\bigr) = 0$이다. 따라서 $\mathbb{P}v \notin \mathbf{H}^1_0(\Omega)^2$이다.
:::

## 예시와 반례

:::example[(4)의 분해를 숫자로 확인하기]
(4)의 $v$, $w$, $\operatorname{grad} q_0$의 제곱을 원판에서 적분하면 차례로 $\frac{4\pi}{3}$, $\frac{\pi}{6}$, $\frac{7\pi}{6}$이고 $\frac{\pi}{6} + \frac{7\pi}{6} = \frac{4\pi}{3}$입니다. 벡터장의 에너지 가운데 여덟 중 일곱이 기울기입니다. 벽의 점 $(0, 1)$에서 $w = (-1, 0)$입니다. 가운데에서는 $w = (\frac12, 0)$으로 오른쪽으로 흐르고, 위아래 벽을 따라 왼쪽으로 돌아옵니다.
:::

:::example[정사각형에서 코사인으로 풀기]
$\Omega = (0, \pi)^2$이고 $v$가 $(\sin x_1\cos x_2, 0)$이 주는 원소라 합니다. $q = -\frac12\cos x_1\cos x_2$는 $\operatorname{lap} q = \cos x_1\cos x_2 = \operatorname{div} v$를 만족하고, 네 변에서 $q$의 법선 방향의 도함수와 $v$의 법선 성분이 모두 $0$입니다. 남는 것은
$$
w = \frac12\bigl(\sin x_1\cos x_2,\ -\cos x_1\sin x_2\bigr)
$$
입니다. 정사각형의 경계는 매끄럽지 않아 (2)의 뒷부분을 그대로 쓸 수 없지만, $w = (\partial_2\psi, -\partial_1\psi)$, $\psi = \frac12\sin x_1\sin x_2$이고 $\psi$가 변에서 $0$이므로, 반복적분으로 부분적분하면 $\mathbb{R}^2$의 매끄러운 $\eta$마다 $\int_\Omega\langle w, \operatorname{grad}\eta \rangle = 0$입니다. 이 흐름은 정사각형 안을 한 바퀴 도는 소용돌이입니다.
:::

:::counterexample[기울기와 발산이 없는 벡터장이 늘 직교하지는 않는다]
$\Omega$가 단위원판이고 $v$가 $(1, 0)$이 주는 원소라 합니다. $v$는 발산이 $0$이고 동시에 $x_1$의 기울기입니다. $v = v + 0$도, $v = 0 + \operatorname{grad} x_1$도 "발산이 없는 것과 기울기의 합"입니다. (1)의 분해가 하나뿐인 것은 앞부분이 벽을 뚫지 않는다는 것까지 요구하기 때문입니다. 그래서 $\mathbb{P}v = 0$입니다.
:::

## 확인 질문

:::check[v 가 이미 발산이 0 이면 ℙv = v 인가?]
아닙니다. 경계를 뚫고 지나가는 흐름이면 달라집니다. 상수 벡터장은 $0$으로 갑니다. $\mathbb{P}v = v$인 것은 $v \in H$일 때뿐입니다.
:::

:::check[나비에–스토크스 방정식의 양변에 ℙ 를 쓰면 압력 항은 어떻게 되는가?]
압력이 $\mathbf{H}^1(\Omega)$의 원소이면 (3)에 의해 $\mathbb{P}\mathsf{D}p = 0$이므로 사라집니다. 대신 점성 항은 $\mathbb{P}\operatorname{lap} u$가 됩니다. (4)가 보여 주듯이 벽이 있으면 이것을 $\operatorname{lap}\mathbb{P}u$와 같다고 볼 수 없습니다.
:::
