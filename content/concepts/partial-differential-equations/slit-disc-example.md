---
title: 틈이 있는 원판
title_en: The Slit Disc
aliases: [칼집을 낸 원판, 연장할 수 없는 𝐇¹ 의 원소, slit disc example, domain without extension property]
kind: proposition
field: partial-differential-equations
msc: ["46E35", "35J25"]
level: undergrad
summary: "원판에서 반지름 하나를 뺀 열린집합에는, 틈의 양쪽에서 값이 달라서 원판의 𝐇¹ 의 원소를 제한해 얻을 수 없는 𝐇¹ 의 원소가 있다. 그래서 원판에서 매끄러운 함수로 어림할 수 없는 원소가 있고, 평면 전체로 늘이는 사상도 없다."
requires: [open-set-in-metric-space, interior-and-closure, complete-metric-space, integral-on-an-open-set, integral-in-spherical-coordinates, change-of-variables-on-open-sets, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, sobolev-space-h1-zero, zero-extension-and-zero-on-a-ball, slices-and-boundary-trace-on-a-box, logarithmic-cutoffs-at-a-point, smooth-bump-functions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Segment property 의 정의, sobolev.tex:365–374; 조밀성 정리, sobolev.tex:758–765; extension operator 의 정의, sobolev.tex:2436–2464"
    checked: original
    note: "출처는 segment property 를 만족하는 열린집합에서 ℝⁿ 의 시험함수의 제한이 W^{k,p} 에서 조밀하다는 정리와, 늘이는 작용소(extension operator)의 정의를 적는다. 이 항목은 그 성질이 없는 영역에서 두 결론이 무너지는 예이다. 진술과 증명은 이 강의의 상자의 단면으로 직접 썼다."
  - ref: clason-finite-element-methods
    loc: "Theorem 2.1 과 그 앞의 설명 (p.15)"
    checked: original
    note: "립시츠 영역에서 매끄러운 함수가 조밀하다는 정리를 증명 없이 적으면서, 아무 영역에서나 성립하는 성질은 아니라고 덧붙인다. (3)은 원판 전체에서 연속미분가능한 함수의 제한이 조밀하지 않은 영역의 예이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다.

$B = B(0, 1) \subseteq \mathbb{R}^2$이고
$$
\begin{gathered}
N = \{x \in B : x_2 = 0,\ x_1 \le 0\}, \\
S = B - N
\end{gathered}
$$
라 하자. $S$는 [[open-set-in-metric-space|열린집합]]이고, $N$은 $B$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이다. $S$를 **틈이 있는 원판**이라 하고 $N$을 그 틈이라 한다. $x \in S$에서 $\lVert x \rVert + x_1 > 0$이고
$$
v(x) = \frac{x_2}{\sqrt{2(\lVert x \rVert + x_1)}}
$$
로 둔다. $v$는 매끄럽고, $-\pi < \theta < \pi$이고 $0 < r < 1$이면 $v(r\cos\theta, r\sin\theta) = \sqrt{r}\,\sin(\theta/2)$이다.

1. (유한한 에너지) $J_Sv \in \mathbf{H}^1(S)$이고 $\mathsf{D}_j(J_Sv) = J_S(\partial_jv)$이며
   $$
   \begin{gathered}
   \lVert J_Sv \rVert^2 = \frac{\pi}{3}, \\
   \lVert \mathsf{D}_1(J_Sv) \rVert^2 + \lVert \mathsf{D}_2(J_Sv) \rVert^2 = \frac{\pi}{2}
   \end{gathered}
   $$
   이다.
2. (원판의 원소의 제한이 아니다) $\operatorname{res}_Sw = J_Sv$인 $w \in \mathbf{H}^1(B)$는 없다.
3. (제한들의 공간) $\operatorname{res}_S$는 $\mathbf{H}^1(B)$에서 $\mathbf{H}^1(S)$로의 내적을 보존하는 선형사상이고, 그 상은 $\mathbf{H}^1(S)$의 닫힌 부분공간이며 $\mathbf{H}^1(S)$와 같지 않다. 따라서 $f$와 모든 $\partial_jf$가 $\mathcal{R}^2(B)$에 드는 연속미분가능한 $f : B \to \mathbb{R}$의 제한이 주는 원소 $J_S(f|_S)$ 전체는 $\mathbf{H}^1(S)$에서 조밀하지 않다.
4. (늘일 수 없다) $\operatorname{res}_Sw = J_Sv$인 $w \in \mathbf{H}^1(\mathbb{R}^2)$는 없다. 따라서 모든 $u \in \mathbf{H}^1(S)$에서 $\operatorname{res}_S(\mathsf{E}u) = u$인 사상 $\mathsf{E} : \mathbf{H}^1(S) \to \mathbf{H}^1(\mathbb{R}^2)$는 없다. 선형이나 연속이 아니어도 그렇다.
5. (경계에서 $0$인 원소도 틈을 본다) $\operatorname{ext}_B(\mathbf{H}^1_0(S))$는 $\mathbf{H}^1_0(B)$에 포함되고 $\mathbf{H}^1_0(B)$와 같지 않다.
:::

:::english
Let $B = B(0, 1) \subseteq \mathbb{R}^2$,
$$
\begin{gathered}
N = \{x \in B : x_2 = 0,\ x_1 \le 0\}, \\
S = B - N.
\end{gathered}
$$
The set $S$ is open and $N$ is negligible in $B$. We call $S$ the slit disc and $N$ its slit. For $x \in S$ we have $\lVert x \rVert + x_1 > 0$, and we put
$$
v(x) = \frac{x_2}{\sqrt{2(\lVert x \rVert + x_1)}}.
$$
The function $v$ is smooth, and $v(r\cos\theta, r\sin\theta) = \sqrt{r}\,\sin(\theta/2)$ for $-\pi < \theta < \pi$ and $0 < r < 1$.

1. (Finite energy) $J_Sv \in \mathbf{H}^1(S)$, $\mathsf{D}_j(J_Sv) = J_S(\partial_jv)$, and
   $$
   \begin{gathered}
   \lVert J_Sv \rVert^2 = \frac{\pi}{3}, \\
   \lVert \mathsf{D}_1(J_Sv) \rVert^2 + \lVert \mathsf{D}_2(J_Sv) \rVert^2 = \frac{\pi}{2}.
   \end{gathered}
   $$
2. (Not a restriction from the disc) There is no $w \in \mathbf{H}^1(B)$ with $\operatorname{res}_Sw = J_Sv$.
3. (The space of restrictions) $\operatorname{res}_S$ is a linear map from $\mathbf{H}^1(B)$ to $\mathbf{H}^1(S)$ preserving inner products. Its image is a closed subspace of $\mathbf{H}^1(S)$ and is not equal to $\mathbf{H}^1(S)$. Hence the elements $J_S(f|_S)$, for continuously differentiable $f : B \to \mathbb{R}$ with $f$ and all $\partial_jf$ in $\mathcal{R}^2(B)$, are not dense in $\mathbf{H}^1(S)$.
4. (No extension) There is no $w \in \mathbf{H}^1(\mathbb{R}^2)$ with $\operatorname{res}_Sw = J_Sv$. Hence there is no map $\mathsf{E} : \mathbf{H}^1(S) \to \mathbf{H}^1(\mathbb{R}^2)$ with $\operatorname{res}_S(\mathsf{E}u) = u$ for every $u \in \mathbf{H}^1(S)$, even if $\mathsf{E}$ is not required to be linear or continuous.
5. (Elements vanishing on the boundary also see the slit) $\operatorname{ext}_B(\mathbf{H}^1_0(S))$ is contained in $\mathbf{H}^1_0(B)$ and is not equal to it.
:::

## 직관

종이 원판에 가장자리에서 중심까지 칼집을 냅니다. 종이는 여전히 한 장이지만, 칼집의 위쪽과 아래쪽을 서로 다른 높이로 벌릴 수 있습니다. $v$가 그런 모양입니다. 틈의 위쪽에서 높이가 $\sqrt{r}$, 아래쪽에서 $-\sqrt{r}$이고, 중심을 돌아가며 부드럽게 이어집니다.

넓이로만 재면 틈은 보이지 않습니다. 선분의 넓이가 $0$이어서 $\mathbf{L}^2(S)$와 $\mathbf{L}^2(B)$는 같은 공간입니다. 그런데 기울기까지 재면 틈이 보입니다. 틈이 없는 원판에서 높이가 선분을 사이에 두고 뛰려면 기울기가 한없이 커야 하고, 에너지가 유한할 수 없기 때문입니다. 틈이 있는 원판에서는 그 선분이 영역에 들지 않으므로 뛰는 데 에너지가 들지 않습니다.

원판에서 매끄러운 함수는 틈의 양쪽에서 같은 값을 갖습니다. 그래서 그런 함수들로 $v$를 어림할 수 없습니다. 경계가 나쁜 영역에서는 "닫힌 영역까지 매끄러운 함수로 어림한다"거나 "밖으로 늘인다"는 편리한 방법이 통하지 않을 수 있다는 것을 이 예가 보여 줍니다. 영역이 경계의 한쪽에만 놓여 있지 않고 틈의 양쪽에 모두 놓여 있는 것이 원인입니다.

## 증명

:::idea
(1)은 직접 셈한다. (2)에서는 틈의 한가운데를 품는 작은 상자를 잡고, 높이가 $t$와 $-t$인 두 단면을 비교한다. 원판의 $\mathbf{H}^1$의 원소이면 두 단면의 차이가 $\sqrt{2t}$의 상수배 이하여야 하는데, $v$의 두 단면의 차이는 줄어들지 않는다.
:::

:::hint
(3)은 (2)에 완비성을 더한 것이다. 노름을 보존하는 사상의 상은 닫혀 있다.
:::

:::proof
$x \ne 0$에서 $\rho = \lVert x \rVert$로 쓴다.

**1의 증명.** $x \in S$이면 $\rho > |x_1|$이거나 $x_1 > 0$이므로 $\rho + x_1 > 0$이고, $v$는 매끄럽다. $x = (r\cos\theta, r\sin\theta)$이면 $\rho + x_1 = 2r\cos^2(\theta/2)$이고 $x_2 = 2r\sin(\theta/2)\cos(\theta/2)$이며 $\cos(\theta/2) > 0$이므로 진술의 식이 나온다.

$S$에서 $c(x) = \sqrt{(\rho + x_1)/2}$로 두자. $v = x_2/(2c)$이고 $x_2^2 = (\rho + x_1)(\rho - x_1)$이므로
$$
\begin{gathered}
v^2 = \frac{\rho - x_1}{2}, \qquad c^2 + v^2 = \rho, \\
c^2 - v^2 = x_1, \qquad 2cv = x_2
\end{gathered}
$$
이다. 둘째 줄의 두 식을 $x_1$로 미분하면 $c\,\partial_1c - v\,\partial_1v = \frac12$, $c\,\partial_1v + v\,\partial_1c = 0$이다. 첫 식에 $-v$, 둘째 식에 $c$를 곱해 더하면 $\rho\,\partial_1v = -\frac{v}{2}$이다. $x_2$로 미분하면 $c\,\partial_2c - v\,\partial_2v = 0$, $c\,\partial_2v + v\,\partial_2c = \frac12$이고, 같은 방법으로 $\rho\,\partial_2v = \frac{c}{2}$이다. 그러므로
$$
\begin{aligned}
(\partial_1v)^2 + (\partial_2v)^2 &= \frac{v^2 + c^2}{4\rho^2} \\
&= \frac{1}{4\rho}
\end{aligned}
$$
이다. 이제 적분한다. $0 < \varepsilon < r < 1$인 고리 $\{\varepsilon \le \rho \le r\}$에서 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)를 쓰고 $\varepsilon \to 0$, $r \to 1$로 보내면, 열린집합 위의 적분의 (3)의 (i)에 의해
$$
\begin{gathered}
\int_{B - \{0\}}\frac{1}{4\rho} = 2\pi\int_0^1\frac14\,d\rho = \frac{\pi}{2}, \\
\int_{B - \{0\}}\frac{\rho}{2} = 2\pi\int_0^1\frac{\rho^2}{2}\,d\rho = \frac{\pi}{3}
\end{gathered}
$$
이다. $N$을 빼도 적분은 같다(그 항목의 (6)의 (ii)). $x_1$의 부호를 바꾸는 반사는 $B$를 $B$로 옮기므로 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (3)과 (5)에 의해 $\int_Bx_1 = 0$이고, $N$을 뺀 $\int_Sx_1$도 $0$이다. 그러므로 $\int_Sv^2 = \frac{\pi}{3}$이고 $\int_S((\partial_1v)^2 + (\partial_2v)^2) = \frac{\pi}{2}$이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 나머지가 나온다.

**2의 증명.** 그런 $w$가 있다고 하자.
$$
\begin{aligned}
Q = \{x \in \mathbb{R}^2 :\ &-\tfrac34 < x_1 < -\tfrac14, \\
&-\tfrac14 < x_2 < \tfrac14\}
\end{aligned}
$$
이라 하면 $\overline{Q}$의 점의 노름의 제곱은 $\frac{9}{16} + \frac{1}{16} < 1$ 이하이므로 $\overline{Q} \subseteq B$이고, $w_Q = \operatorname{res}_Qw \in \mathbf{H}^1(Q)$이다. [[slices-and-boundary-trace-on-a-box|상자의 단면과 경계 자취]]를 $n = 2$, $j = 2$로 쓰자. $Q' = (-\frac34, -\frac14)$이다.

$0 < t < \frac14$라 하고 $0 < a' < t < b' < \frac14$인 $a'$, $b'$을 잡아 $P = \{x \in Q : a' < x_2 < b'\}$으로 두자. $P \subseteq S$이므로 $\operatorname{res}_Pw_Q = J_P(v|_P)$이고, $v$는 $\overline{P} \subseteq S$에서 연속이다. 그 항목의 (6)의 (ii)와 (5)에 의해 $\mathsf{s}^2_tw_Q$는 $x_1$에서의 값이 $v(x_1, t)$인 함수가 주는 원소이다. 마찬가지로 $\mathsf{s}^2_{-t}w_Q$는 $v(x_1, -t) = -v(x_1, t)$가 주는 원소이다. $-\frac34 < x_1 < -\frac14$이면
$$
v(x_1, t)^2 = \frac{\rho - x_1}{2} \ge |x_1| \ge \frac14
$$
이므로
$$
\begin{aligned}
&\lVert \mathsf{s}^2_tw_Q - \mathsf{s}^2_{-t}w_Q \rVert^2 \\
&\quad = \int_{-3/4}^{-1/4}4v(x_1, t)^2\,dx_1 \ge \frac12
\end{aligned}
$$
이다. 그런데 그 항목의 (2)에 의해 왼쪽은 $2t\lVert \mathsf{D}_2w_Q \rVert^2$ 이하이다. $t$가 충분히 작으면 이것은 $\frac12$보다 작으므로 모순이다.

**3의 증명.** $N$이 $B$에서 뺄 수 있는 집합이므로, 𝐋² 에서의 제한과 영 연장의 (3)을 $q = 1$, $V_1 = S$로 쓰면 $\operatorname{res}_S : \mathbf{L}^2(B) \to \mathbf{L}^2(S)$는 내적을 보존한다. $w \in \mathbf{H}^1(B)$이면 약한 도함수의 (5)의 (i)에 의해 $\mathsf{D}_j(\operatorname{res}_Sw) = \operatorname{res}_S(\mathsf{D}_jw)$이므로 $\operatorname{res}_S$는 $\mathbf{H}^1$의 내적도 보존한다. $\mathbf{H}^1(B)$는 [[complete-metric-space|완비]]이므로 상도 완비이고, 따라서 $\mathbf{H}^1(S)$에서 닫혀 있다. (1)과 (2)에 의해 $J_Sv$는 상에 들지 않는다.

$f$가 마지막 문장의 함수이면 이미 아는 함수의 약한 도함수의 (1)의 (i)에 의해 $J_Bf \in \mathbf{H}^1(B)$이고 $J_S(f|_S) = \operatorname{res}_S(J_Bf)$는 상의 원소이다. 상이 닫혀 있으므로 이런 원소 전체의 [[interior-and-closure|폐포]]도 상에 포함되고, $J_Sv$는 그 폐포에 들지 않는다.

**4의 증명.** 그런 $w$가 있으면 $\operatorname{res}_Bw \in \mathbf{H}^1(B)$이고 $\operatorname{res}_S(\operatorname{res}_Bw) = J_Sv$이므로 (2)에 어긋난다. $\mathsf{E}$가 있으면 $w = \mathsf{E}(J_Sv)$가 그런 원소이다.

**5의 증명.** 포함은 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)이다. $Q$는 (2)의 증명의 상자라 하자. $\mathbf{H}^1_0(B)$의 원소 $z$에 $\mathsf{s}^2_0(\operatorname{res}_Qz)$를 짝짓는 사상은 $\mathbf{H}^1$의 노름에 대하여 연속이다. $\psi \in C_c^\infty(S)$를 $0$으로 늘인 함수 $\widetilde{\psi}$는 $B$에서 매끄럽고 $N$에서 $0$이므로, 상자의 단면과 경계 자취의 (5)에 의해 $J_B\widetilde{\psi}$에서 이 사상의 값은 $0$이다. $\operatorname{ext}_B$는 $\mathbf{H}^1$의 노름을 보존하고 이런 $J_S\psi$가 $\mathbf{H}^1_0(S)$에서 조밀하므로, $\operatorname{ext}_B(\mathbf{H}^1_0(S))$의 모든 원소에서 이 사상의 값은 $0$이다.

한편 $p = (-\frac12, 0)$이고 $\varphi$가 $C(p, \frac{1}{16})$과 $B(p, \frac18)$의 [[smooth-bump-functions|범프 함수]]이면 $J_B\varphi \in \mathbf{H}^1_0(B)$인데, 이 사상의 값은 $x_1$에서의 값이 $\varphi(x_1, 0)$인 연속함수가 주는 원소이다. 이 함수는 $-\frac12$에서 $1$이므로 그 원소는 $0$이 아니다.
:::

## 예시와 반례

:::example[틈의 양쪽의 값]
$x_1 = -\frac12$에서 틈에 위로 다가가면 $v$는 $\sqrt{1/2}$, 약 $0.707$로 가고, 아래로 다가가면 약 $-0.707$로 갑니다. $x_1 = -\frac{1}{100}$에서는 $0.1$과 $-0.1$입니다. 중심에 가까워질수록 벌어진 틈이 좁아지고, 중심에서 $v$는 $0$으로 이어집니다.
:::

:::example[틈의 끝이 원인은 아니다]
$\beta$가 $C(p, \frac{1}{16})$과 $B(p, \frac18)$의 범프 함수이고 $p = (-\frac12, 0)$이라 합니다. $x_2 > 0$에서 $\beta(x)$, $x_2 < 0$에서 $-\beta(x)$, 틈이 아닌 $x_2 = 0$에서 $0$인 함수는 $S$에서 매끄럽고 편도함수가 유계이므로 $\mathbf{H}^1(S)$의 원소를 줍니다. 그래도 (2)의 증명이 그대로 통해서 이 원소도 $\mathbf{H}^1(B)$의 원소의 제한이 아닙니다. $v$의 기울기는 중심의 둘레에서 유계가 아니지만, 제한이 아닌 까닭은 그것이 아니라 양쪽의 값이 다르다는 것입니다.
:::

:::example[출처의 조건이 깨지는 곳]
원판이나 상자에서는 경계까지 매끄러운 함수가 $\mathbf{H}^1$에서 조밀합니다. Dionne 의 책은 더 넓은 영역에서 이것을 증명하려고, 경계의 점 $x$마다 그 둘레의 $\overline{\Omega}$의 모든 점 $z$를 정해진 한 벡터 $y$의 방향으로 조금 밀면($z + \delta y$, $0 < \delta < 1$) $\Omega$ 안으로 들어간다는 조건을 둡니다. $S$에서는 틈의 점 $x = (-\frac12, 0)$에서 이것이 깨집니다. $\overline{S}$는 닫힌 원판이므로, 어떤 $y$를 잡아도 작은 $\delta$에 대하여 $z = x - \delta y$는 $x$의 둘레의 $\overline{S}$의 점이고 $z + \delta y = x$는 $S$의 점이 아닙니다.
:::

:::counterexample[점을 빼면 이런 일이 없다]
$S$ 대신 $B - \{0\}$을 쓰면 (2), (3), (5)와 같은 일은 일어나지 않습니다. [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 (3)에 의해 $\mathbf{H}^1(B - \{0\})$의 모든 원소는 $\mathbf{H}^1(B)$의 원소의 제한이고, [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 $\operatorname{ext}_B(\mathbf{H}^1_0(B - \{0\})) = \mathbf{H}^1_0(B)$입니다. 점과 선분은 둘 다 넓이가 $0$이지만, 평면의 에너지는 둘을 구별합니다.
:::

## 확인 질문

:::check[v 대신 |v| 를 쓰면 𝐇¹(B) 의 원소의 제한이 되는가?]
됩니다. $|v(x)| = \sqrt{(\lVert x \rVert - x_1)/2}$는 $B$ 전체에서 연속인 함수로 이어지고, 틈의 양쪽에서 값이 같습니다. $x_2 = 0$인 점들 밖에서 연속미분가능하고 기울기의 크기는 $\frac{1}{2}\lVert x \rVert^{-1/2}$이므로, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)를 $B - \{0\}$에 쓰고 (3)의 (i)로 $0$을 더하면 $\mathbf{H}^1(B)$의 원소를 준다는 것을 알 수 있습니다.
:::

:::check[𝐇¹(S) 에서 C_c^∞(S) 의 원소가 주는 원소들이 조밀하지 않다는 것은 (3)에서 나오는가?]
나옵니다. $C_c^\infty(S)$의 원소를 $0$으로 늘이면 (3)의 $f$가 되므로 그런 원소들의 폐포 $\mathbf{H}^1_0(S)$도 $J_Sv$를 갖지 않습니다. 다만 이것은 틈과 관계없이 공집합이 아닌 모든 유계 열린집합에서 참입니다([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (7)). (3)은 원판의 경계에서 아무 조건이 없는 함수들까지 허락해도 모자란다는 더 강한 말입니다.
:::
