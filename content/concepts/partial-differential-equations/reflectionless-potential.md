---
title: 되비치지 않는 퍼텐셜
title_en: A Reflectionless Potential
aliases: [무반사 퍼텐셜, 푀슐–텔러 퍼텐셜, 쌍곡시컨트 제곱 퍼텐셜, reflectionless potential, sech-squared potential, Pöschl–Teller potential]
kind: proposition
field: partial-differential-equations
msc: ["81Q05", "34L40", "81Q60", "35J10"]
level: grad
summary: 쌍곡코사인의 제곱의 역수에 음의 부호를 붙인 우물은 모든 에너지의 파동을 하나도 되돌려 보내지 않는다. 해밀토니언을 일차 작용소 둘의 곱으로 나누어 이것을 증명하고, 묶인 상태가 하나뿐이라는 것과 시간에 따르는 방정식의 해의 식을 자유 방정식의 해로 적는다.
requires: [scattering-by-a-one-dimensional-potential, bound-states-by-the-birman-schwinger-method, linear-equation-of-order-n, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, complex-l2-and-sobolev-spaces, sobolev-spaces-on-rn-by-fourier, fourier-transform-on-l2-of-rn, sobolev-functions-on-an-interval, orthogonal-decomposition-of-a-hilbert-space, unitary-groups-and-their-generators, free-schrodinger-equation]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 16 (pp.93–100), 식 (16.1)–(16.4), Theorem 16.1"
    checked: original
    note: "출처의 작용소는 −d²/dx² − 2 sech² 이고 ½ 이 없어서 에너지가 이 항목의 두 배이다. 일차 작용소 둘로 나누는 것은 식 (16.1), (16.2), 일반화된 고유함수는 p.95, 되비치지 않는다는 말은 p.97 에 있다. 다른 고윳값이 없다는 증명의 마지막 단계는 출처에서 생략되어 있고, Theorem 16.1 의 분해는 증명의 줄거리만 있다. (1)의 정의역, (2)와 (4)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\operatorname{sech}x = \dfrac{1}{\cosh x}$로 쓰고([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]), 퍼텐셜
$$
V(x) = -(\operatorname{sech}x)^2 \quad (x \in \mathbb{R})
$$
을 생각한다. $\mathbf{L}^2$, $\mathbf{H}^k$은 $\mathbf{L}^2(\mathbb{R}; \mathbb{C})$, $\mathbf{H}^k(\mathbb{R}; \mathbb{C})$를 줄인 것이고 $J$, $\mathsf{D}$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이다. $u \in \mathbf{H}^1$에 대하여
$$
\begin{aligned}
\mathsf{a}u &= \mathsf{D}u + \mathsf{M}_{\tanh}u, \\
\mathsf{a}^*u &= -\mathsf{D}u + \mathsf{M}_{\tanh}u
\end{aligned}
$$
로 두고, $u \in \mathbf{H}^2$에 대하여
$$
\begin{aligned}
A_0u &= -\tfrac12\mathsf{D}\mathsf{D}u, \\
Au &= -\tfrac12\mathsf{D}\mathsf{D}u + \mathsf{M}_Vu
\end{aligned}
$$
로 둔다. $s = J\bigl(\tfrac{1}{\sqrt2}\operatorname{sech}\bigr)$이고, $U_0$은 [[free-schrodinger-equation|자유 슈뢰딩거 군]]이다.

다음이 성립한다.

1. (**일차 작용소로 나누기**) $u \in \mathbf{H}^2$이면 $\mathsf{a}u, \mathsf{a}^*u \in \mathbf{H}^1$이고
   $$
   \begin{aligned}
   \mathsf{a}^*\mathsf{a}u &= 2Au + u, \\
   \mathsf{a}\mathsf{a}^*u &= 2A_0u + u
   \end{aligned}
   $$
   이다. $u \in \mathbf{H}^3$이면 $\mathsf{a}^*u \in \mathbf{H}^2$이고 $A\mathsf{a}^*u = \mathsf{a}^*A_0u$이다.
2. (**묶인 상태는 하나**) $\lVert s \rVert = 1$, $\mathsf{a}s = 0$, $As = -\frac12s$이다. $V$의 [[bound-states-by-the-birman-schwinger-method|고윳값]]은 $-\frac12$ 하나이고 그 고유공간은 $\mathbb{C}s$이다.
3. (**되비치지 않는다**) $k > 0$이라 하자. $-\frac12\psi'' + V\psi = \frac{k^2}{2}\psi$의 두 번 연속미분가능한 해 가운데, 어떤 $\mathsf{r}, \mathsf{t} \in \mathbb{C}$에 대하여 $x \to -\infty$이면 $\psi(x) - (e^{ikx} + \mathsf{r}e^{-ikx}) \to 0$이고 $x \to \infty$이면 $\psi(x) - \mathsf{t}e^{ikx} \to 0$인 것은 정확히 하나이며, 그것은
   $$
   \psi(x) = -\frac{(\tanh x - ik)e^{ikx}}{1 + ik}
   $$
   이다. 이때
   $$
   \begin{aligned}
   \mathsf{r} &= 0, \\
   \mathsf{t} &= \frac{ik - 1}{ik + 1} = e^{2i\arctan(1/k)}
   \end{aligned}
   $$
   이다. 따라서 모든 $k > 0$에서 $|\mathsf{t}| = 1$이다.
4. (**시간에 따르는 해**) 모든 $w \in \mathbf{H}^1$에서 $\lVert \mathsf{a}^*w \rVert^2 = \lVert \mathsf{D}w \rVert^2 + \lVert w \rVert^2$이다. 모든 $u \in \mathbf{L}^2$에 대하여
   $$
   u = \langle u, s \rangle s + \mathsf{a}^*w
   $$
   인 $w \in \mathbf{H}^1$이 정확히 하나 있고, 두 항은 직교한다. 이 $w$로
   $$
   U(t)u = e^{it/2}\langle u, s \rangle s + \mathsf{a}^*U_0(t)w
   $$
   라 두면 $U$는 $\mathbf{L}^2$의 [[unitary-groups-and-their-generators|유니터리 군]]이고, 그 생성작용소는 정의역이 $\mathbf{H}^2$인 $A$이다. 따라서 $u_0 \in \mathbf{H}^2$이면 $u(t) = U(t)u_0$은 $u(0) = u_0$이고 모든 $t$에서 $u(t) \in \mathbf{H}^2$, $iu'(t) = Au(t)$인 하나뿐인 C¹ 함수 $\mathbb{R} \to \mathbf{L}^2$이다.
:::

:::english
Let $\operatorname{sech} = 1/\cosh$ and $V = -\operatorname{sech}^2$ on $\mathbb{R}$. On $\mathbf{H}^1$ put $\mathsf{a}u = \mathsf{D}u + \tanh \cdot u$ and $\mathsf{a}^*u = -\mathsf{D}u + \tanh \cdot u$; on $\mathbf{H}^2$ put $A_0u = -\frac12\mathsf{D}\mathsf{D}u$ and $Au = A_0u + Vu$. Let $s$ be the element given by $\operatorname{sech}/\sqrt2$ and $U_0$ the free Schrödinger group.

1. (**Factorisation**) On $\mathbf{H}^2$, $\mathsf{a}^*\mathsf{a} = 2A + 1$ and $\mathsf{a}\mathsf{a}^* = 2A_0 + 1$; on $\mathbf{H}^3$, $A\mathsf{a}^* = \mathsf{a}^*A_0$.
2. (**One bound state**) $\lVert s \rVert = 1$, $\mathsf{a}s = 0$, $As = -\frac12s$; the only eigenvalue of $V$ is $-\frac12$, with eigenspace $\mathbb{C}s$.
3. (**No reflection**) For $k > 0$ exactly one twice continuously differentiable solution at energy $k^2/2$ is asymptotic to $e^{ikx} + \mathsf{r}e^{-ikx}$ at $-\infty$ and to $\mathsf{t}e^{ikx}$ at $\infty$ for some $\mathsf{r}$, $\mathsf{t}$. It is $-(\tanh x - ik)e^{ikx}/(1 + ik)$, with $\mathsf{r} = 0$ and $\mathsf{t} = \frac{ik - 1}{ik + 1} = e^{2i\arctan(1/k)}$, so $|\mathsf{t}| = 1$.
4. (**Time evolution**) $\lVert \mathsf{a}^*w \rVert^2 = \lVert \mathsf{D}w \rVert^2 + \lVert w \rVert^2$ on $\mathbf{H}^1$. Each $u \in \mathbf{L}^2$ is $\langle u, s \rangle s + \mathsf{a}^*w$ with exactly one $w \in \mathbf{H}^1$, and the two terms are orthogonal. With this $w$, $U(t)u = e^{it/2}\langle u, s \rangle s + \mathsf{a}^*U_0(t)w$ defines a unitary group whose generator is $A$ with domain $\mathbf{H}^2$. Hence for $u_0 \in \mathbf{H}^2$ the function $U(t)u_0$ is the only $C^1$ solution of $iu' = Au$ with values in $\mathbf{H}^2$ and $u(0) = u_0$.
:::

## 직관

물결이 바닥의 웅덩이 위를 지나면 깊이가 바뀌는 곳에서 일부가 되돌아옵니다. 네모 우물도 대개 그렇습니다. 그런데 모양을 아주 잘 고른 웅덩이는 어떤 물결도 되돌려 보내지 않습니다. 우물의 여기저기에서 생긴 작은 반사가 서로 꼭 맞게 지워지기 때문입니다.

왜 그런지는 계산보다 구조가 잘 보여 줍니다. 이 우물의 해밀토니언은 $\mathsf{a}^*\mathsf{a}$이고, 두 인수의 순서를 바꾼 $\mathsf{a}\mathsf{a}^*$는 퍼텐셜이 없는 해밀토니언입니다(상수와 배수는 빼고 말했습니다). 그래서 $\mathsf{a}^*$는 자유 방정식의 해를 이 우물의 해로 옮기는 번역기입니다. 평면파 $e^{ikx}$를 번역하면 $(\tanh x - ik)e^{ikx}$가 됩니다. 번역기는 앞에 붙는 계수만 바꾸고 진행 방향은 바꾸지 않으므로, 오른쪽으로 가는 파동에서 왼쪽으로 가는 파동이 생길 수 없습니다.

번역할 수 없는 상태가 꼭 하나 있습니다. 번역기가 만드는 모든 상태에 수직인 $s$이고, 이것이 우물에 묶인 상태입니다.

되비치지 않는다고 해서 우물이 없는 것과 같지는 않습니다. 지나간 파동의 위상은 $2\arctan(1/k)$만큼 바뀝니다.

:::figure{name="reflectionless-potential" alt="맨 위에 얕은 우물이 있다. 가운데 그림에서 파수 1인 파동의 실수부는 우물 왼쪽에서 자유 파동과 겹치고 오른쪽에서는 어긋나 있다. 아래 그림에서 절댓값의 제곱은 우물 가까이에서만 1보다 작고 양쪽에서는 물결 없이 1이다."}
$c = 1$일 때가 이 항목의 우물이고 (3)의 $\psi$를 그렸습니다. 파수 $k$를 어떻게 바꾸어도 왼쪽에 간섭의 물결이 생기지 않고, 오른쪽의 위상만 바뀝니다. 깊이 $c$를 바꾸면 $V(x) = -c(\operatorname{sech}x)^2$의 해를 수치로 구해 그립니다. $k$가 작을 때 $c$를 $0.5$나 $2$로 바꾸면 왼쪽에 물결이 나타나고, $c = 3$으로 바꾸면 다시 보이지 않습니다.
:::

## 증명

:::idea
$\mathsf{a}^*\mathsf{a}$와 $\mathsf{a}\mathsf{a}^*$를 펼치면 $\tanh$의 도함수 $(\operatorname{sech}x)^2$의 부호만 다르다. 앞에서는 퍼텐셜이 생기고 뒤에서는 지워진다.
:::

:::hint
(2)에서 $Au = Eu$이면 $w = \mathsf{a}u$는 퍼텐셜이 $0$인 방정식 $A_0w = Ew$를 만족한다.
:::

:::hint
(4)에서 $\mathsf{a}^*\mathbf{H}^1$에 수직인 $g$는 $\mathsf{D}g = -\mathsf{M}_{\tanh}g$를 만족한다.
:::

:::proof
$\theta = \tanh$로 쓴다. $|\theta| < 1$이고 $\theta' = \operatorname{sech}^2 = 1 - \theta^2$이며([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)), $\theta$의 모든 도함수는 $\theta$의 다항식이므로 유계이다. 따라서 $\mathsf{M}_\theta$는 $\mathbf{H}^k$을 $\mathbf{H}^k$으로 보내고 $\mathsf{D}\mathsf{M}_\theta u = \mathsf{M}_\theta\mathsf{D}u + \mathsf{M}_{\theta'}u$이다([[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 (7)의 (iv)). $\mathbf{H}^k$은 $k$째까지의 약한 도함수가 있는 원소 전체이다([[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 (2)의 (i)).

**1의 증명.** $\mathsf{a}$, $\mathsf{a}^*$는 $\mathbf{H}^{k+1}$을 $\mathbf{H}^k$으로 보낸다. $u \in \mathbf{H}^2$이면
$$
\begin{aligned}
\mathsf{a}^*\mathsf{a}u &= -\mathsf{D}\mathsf{D}u - \mathsf{D}\mathsf{M}_\theta u \\
&\quad + \mathsf{M}_\theta\mathsf{D}u + \mathsf{M}_{\theta^2}u \\
&= -\mathsf{D}\mathsf{D}u + \mathsf{M}_{\theta^2 - \theta'}u
\end{aligned}
$$
이고 $\theta^2 - \theta' = 1 - 2\operatorname{sech}^2 = 1 + 2V$이다. 같은 방법으로 $\mathsf{a}\mathsf{a}^*u = -\mathsf{D}\mathsf{D}u + \mathsf{M}_{\theta^2 + \theta'}u$이고 $\theta^2 + \theta' = 1$이다. $u \in \mathbf{H}^3$이면 $2A\mathsf{a}^*u = (\mathsf{a}^*\mathsf{a} - 1)\mathsf{a}^*u = \mathsf{a}^*(\mathsf{a}\mathsf{a}^* - 1)u = 2\mathsf{a}^*A_0u$이다.

**도구 셋.** (가) $u, w \in \mathbf{H}^1$이면 $\langle \mathsf{a}u, w \rangle = \langle u, \mathsf{a}^*w \rangle$이다. 부분적분이다(복소수값 𝐋² 과 소볼레프 공간의 (5)의 (ii), (6)의 (ii)).

(나) $w \in \mathbf{H}^1$이고 $\mathsf{a}^*w \in \mathbf{H}^k$이면 $w \in \mathbf{H}^{k+1}$이다($k = 1, 2$). $\mathsf{D}w = \mathsf{M}_\theta w - \mathsf{a}^*w$이므로 $w \in \mathbf{H}^1$에서 $\mathsf{D}w \in \mathbf{H}^1$, 곧 $w \in \mathbf{H}^2$을 얻고, $k = 2$이면 한 번 더 되풀이한다.

(다) $g \in \mathbf{H}^1$이고 $\mathsf{a}g = 0$이면 $g \in \mathbb{C}s$이다. $\mathsf{D}g = -\mathsf{M}_\theta g$이므로 유계 열린구간마다 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2), (5)를 실수부와 허수부에 쓰면 $g = Jf$인 연속미분가능한 $f$가 있고 $f' = -\theta f$이다. $(f\cosh)' = f'\cosh + f\sinh = 0$이므로 $f$는 $\operatorname{sech}$의 상수배이다.

**2의 증명.** $\int_{\mathbb{R}}\frac12\operatorname{sech}^2 = \frac12\bigl(1 - (-1)\bigr) = 1$이므로 $\lVert s \rVert = 1$이다. $\operatorname{sech}' = -\theta\operatorname{sech}$이고 $\operatorname{sech}$와 그 도함수들은 $e^{-|x|}$의 상수배로 눌리므로 $s \in \mathbf{H}^2$이고 $\mathsf{a}s = 0$이다. (1)에서 $2As + s = 0$이다. $u \in \mathbf{H}^2$이고 $Au = Eu$이면 부분적분으로 $u$는 [[bound-states-by-the-birman-schwinger-method|비르만–슈윙거 방법으로 음의 고윳값 세기]]의 뜻에서 $E$의 고유공간에 든다. 따라서 $-\frac12$은 고윳값이다.

거꾸로 $u \ne 0$이 고윳값 $E$의 묶인 상태라 하자. 그 항목의 (7)에 의해 $u = J\psi$이고 $\psi'' = 2(V - E)\psi$이다. $\int|\psi|^2 < \infty$이므로 $\mathsf{D}u \in \mathbf{L}^2$과 $\mathsf{D}\mathsf{D}u = 2\mathsf{M}_{V - E}u$에서 $u \in \mathbf{H}^2$, $Au = Eu$이다. $w = \mathsf{a}u \in \mathbf{H}^1$이라 하자. (1)에 의해 $\mathsf{a}^*w = (2E + 1)u \in \mathbf{H}^2$이므로 (나)에 의해 $w \in \mathbf{H}^3$이고
$$
\begin{aligned}
2A_0w + w &= \mathsf{a}\mathsf{a}^*w \\
&= (2E + 1)\mathsf{a}u \\
&= (2E + 1)w
\end{aligned}
$$
이다. 곧 $A_0w = Ew$이다. 부분적분하면 $w$는 퍼텐셜이 $0$일 때의 $E$의 고유공간에 들므로, 같은 항목의 (7)에 의해 $w = J\chi$이고 $\chi'' = -2E\chi$, $\int_{\mathbb{R}}|\chi|^2 < \infty$이다. $\chi$는 $E < 0$이면 $e^{\pm k'x}$($k' = \sqrt{-2E}$)의, $E = 0$이면 $1$과 $x$의, $E > 0$이면 $e^{\pm i\sqrt{2E}x}$의 일차결합이므로, 온 직선에서 제곱해서 적분할 수 있으려면 $\chi = 0$이어야 한다. 따라서 $\mathsf{a}u = 0$이고 (다)에 의해 $u \in \mathbb{C}s$, $E = -\frac12$이다.

**3의 증명.** $\eta(x) = (\theta(x) - ik)e^{ikx}$라 하자. $\theta'' = -2\theta\theta'$이므로
$$
\begin{aligned}
\eta'' &= \bigl(\theta'' + 2ik\theta' \\
&\qquad - k^2(\theta - ik)\bigr)e^{ikx} \\
&= (-2\theta' - k^2)(\theta - ik)e^{ikx} \\
&= (2V - k^2)\eta
\end{aligned}
$$
이다. 곧 $\eta$는 해이고, $V$와 $k$가 실수이므로 $\overline{\eta}$도 해이다. $\theta(x) \to \pm1$ ($x \to \pm\infty$)이므로 $\eta$는 $x \to -\infty$에서 $-(1 + ik)e^{ikx}$에, $x \to \infty$에서 $(1 - ik)e^{ikx}$에 한없이 가까워진다. $-(1 + ik)$로 나누면 적은 $\psi$이고 $\mathsf{r} = 0$, $\mathsf{t} = -\frac{1 - ik}{1 + ik}$이다.

하나뿐임을 보이자. $\eta$와 $\overline{\eta}$는 $\infty$에서의 모양이 다르므로 일차독립이고, $V$가 연속이므로 해 공간은 2차원이다([[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)의 (i)을 실수부와 허수부에 쓴다). 조건을 만족하는 두 해의 차는 $c_1\eta + c_2\overline{\eta}$이고 $x \to \infty$에서 $e^{ikx}$의 상수배에, $x \to -\infty$에서 $e^{-ikx}$의 상수배에 가까워진다. $e^{ikx}$와 $e^{-ikx}$의 일차결합이 $x \to \infty$나 $x \to -\infty$에서 $0$으로 가면 계수는 모두 $0$이다. 따라서 앞의 조건에서 $c_2 = 0$, 뒤의 조건에서 $c_1 = 0$이다.

$\alpha = \arctan(1/k)$는 $(0, \frac\pi2)$에 있고 $k + i = \sqrt{1 + k^2}\,e^{i\alpha}$이다. $ik - 1 = i(k + i)$, $ik + 1 = i(k - i)$이므로 $\mathsf{t} = \frac{k + i}{k - i} = e^{2i\alpha}$이다.

**4의 증명.** $w \in \mathbf{H}^2$이면 (가)와 (1)에 의해 $\lVert \mathsf{a}^*w \rVert^2 = \langle \mathsf{a}\mathsf{a}^*w, w \rangle = \langle -\mathsf{D}\mathsf{D}w + w, w \rangle = \lVert \mathsf{D}w \rVert^2 + \lVert w \rVert^2$이다. 양쪽은 $\mathbf{H}^1$에서 연속이고 $\mathbf{H}^2$은 $\mathbf{H}^1$에서 조밀하므로 모든 $w \in \mathbf{H}^1$에서 성립한다. 따라서 $\mathsf{a}^* : \mathbf{H}^1 \to \mathbf{L}^2$은 거리를 보존하고, $\mathbf{H}^1$이 완비이므로 상 $\mathsf{a}^*\mathbf{H}^1$은 닫힌 부분공간이다.

$g \in \mathbf{L}^2$이 $\mathsf{a}^*\mathbf{H}^1$에 수직이라 하자. 실수값 $\varphi \in C_c^\infty(\mathbb{R})$마다 $\langle g, J\varphi' \rangle = \langle g, \mathsf{M}_\theta J\varphi \rangle = \langle \mathsf{M}_\theta g, J\varphi \rangle$이므로 $\mathsf{D}g = -\mathsf{M}_\theta g$이고(복소수값 𝐋² 과 소볼레프 공간의 (6)의 (i)), $g \in \mathbf{H}^1$이며 $\mathsf{a}g = 0$이다. (다)에 의해 $g \in \mathbb{C}s$이다. 거꾸로 (가)에 의해 $\langle s, \mathsf{a}^*w \rangle = \langle \mathsf{a}s, w \rangle = 0$이다. 그러므로 [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 분해가 있고, $\mathsf{a}^*$가 단사이므로 $w$는 하나뿐이다.

$U$가 유니터리 군임을 보이자. $\varpi(\xi) = (1 + 4\pi^2\xi^2)^{1/2}$이라 하고 $B = \varpi^{-1}(\mathsf{D})$를 [[fourier-transform-on-l2-of-rn|푸리에 곱셈 작용소]]라 하자. $B$는 $\mathbf{H}^k$에서 $\mathbf{H}^{k+1}$로의 전단사이고, $v \in \mathbf{L}^2$이면 $\lVert Bv \rVert_{\mathbf{H}^1} = \lVert v \rVert$이다. 따라서 복소 힐베르트 공간 $\mathbb{C} \times \mathbf{L}^2$에서
$$
W(c, v) = cs + \mathsf{a}^*Bv
$$
로 정한 $W : \mathbb{C} \times \mathbf{L}^2 \to \mathbf{L}^2$은 전사인 유니터리 사상이다. $\widetilde{U}(t)(c, v) = (e^{it/2}c, U_0(t)v)$는 $\mathbb{C} \times \mathbf{L}^2$의 유니터리 군이고, 성분마다 극한을 보면 그 생성작용소는 정의역이 $\mathbb{C} \times \mathbf{H}^2$이고 $(c, v)$를 $(-\frac12c, A_0v)$로 보낸다([[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (1)). $U_0(t)B = BU_0(t)$이므로 $U(t) = W\widetilde{U}(t)W^{-1}$이다. [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (6)의 (iv)에 의해 $U$는 유니터리 군이고, 그 생성작용소의 정의역은 $\mathbb{C}s + \mathsf{a}^*B\mathbf{H}^2 = \mathbb{C}s + \mathsf{a}^*\mathbf{H}^3$이다. 그 생성작용소는 $w = Bv \in \mathbf{H}^3$일 때 $cs + \mathsf{a}^*w$를
$$
-\tfrac12cs + \mathsf{a}^*A_0w = A(cs + \mathsf{a}^*w)
$$
로 보낸다($BA_0v = A_0Bv$와 (1), (2)를 썼다).

정의역이 $\mathbf{H}^2$임을 보이자. $\mathbb{C}s + \mathsf{a}^*\mathbf{H}^3 \subseteq \mathbf{H}^2$은 분명하다. $u \in \mathbf{H}^2$을 $cs + \mathsf{a}^*w$, $w \in \mathbf{H}^1$로 나누면 $\mathsf{a}^*w = u - cs \in \mathbf{H}^2$이므로 (나)에 의해 $w \in \mathbf{H}^3$이다.

마지막 문장은 유니터리 군과 생성작용소의 (1)의 (iii)과 (4)이다. 그런 C¹ 함수 $u$는 $v \in \mathbf{H}^2$마다 $i\frac{d}{dt}\langle u(t), v \rangle = \langle Au(t), v \rangle = \langle u(t), Av \rangle$를 만족하기 때문이다.
:::

:::remark[위상이 뜻하는 것]
$x$가 큰 곳에서 $\mathsf{t}e^{ikx - ik^2t/2}$의 위상은 $kx - \frac{k^2t}{2} + 2\arctan\frac1k$입니다. 이것을 $k$로 미분하여 $0$으로 놓으면 $x = kt + \frac{2}{1 + k^2}$입니다. 퍼텐셜이 없을 때의 $x = kt$보다 $\frac{2}{1 + k^2}$만큼 앞섭니다. 우물 위에서 입자가 빨라진 만큼 앞서 나간다고 읽을 수 있습니다. 이것은 위상이 머무는 곳을 찾은 어림 계산이고, 파동 묶음이 정말로 이만큼 앞선다는 것을 이 항목에서 증명하지는 않았습니다.
:::

## 예시와 반례

:::example[식으로 적히는 움직이는 해]
$w_0(x) = e^{-x^2/2}$이면 $U_0(t)Jw_0$은 $(1 + it)^{-1/2}e^{-\frac{x^2}{2(1 + it)}}$이 주는 원소입니다. 여기에 $\mathsf{a}^*$를 쓰면
$$
\begin{aligned}
u(x, t) &= \Bigl(\tanh x + \frac{x}{1 + it}\Bigr) \\
&\quad \cdot \frac{1}{\sqrt{1 + it}}\,e^{-\frac{x^2}{2(1 + it)}}
\end{aligned}
$$
이고, 이것은 $iu_t = -\frac12u_{xx} - (\operatorname{sech}x)^2u$의 해입니다. 처음 상태는 $(\tanh x + x)e^{-x^2/2}$이고 묶인 상태 $s$에 수직입니다.
:::

:::example[붙잡히는 확률]
처음 상태가 $\pi^{-1/4}e^{-x^2/2}$이면 $\langle u_0, s \rangle$는 약 $0.9869$이고 그 제곱은 약 $0.974$입니다. (4)에서 $e^{it/2}\langle u_0, s \rangle s$의 크기는 시간이 지나도 그대로입니다. 물리학의 말로는 입자가 우물에 묶여 있을 확률이 늘 약 $97.4\%$입니다.
:::

:::counterexample[깊이를 조금 바꾸면]
$V(x) = -c(\operatorname{sech}x)^2$에서 $c$가 $1$이 아니면 대개 반사가 있습니다. $k = 0.5$에서 투과 계수를 수치로 구하면 $c = 0.5$일 때 약 $0.859$, $c = 2$일 때 약 $0.846$입니다. 그런데 $c = 3$이면 계산한 자리까지 다시 $1$입니다. 우물을 깊게 할수록 반사가 늘거나 주는 것이 아닙니다.
:::

:::counterexample[에너지가 0에 가까울 때]
[[scattering-by-a-one-dimensional-potential|멀리서 상수인 퍼텐셜]]에서는 에너지가 문턱으로 내려가면 투과 계수가 $0$으로 가는 일이 많습니다. 이 우물에서는 $k \to 0$에서도 투과 계수가 $1$입니다. $k = 0$일 때의 해 $\tanh x$가 양쪽 끝에서 유계이기 때문입니다. 대개의 우물에서는 에너지가 $0$인 유계인 해가 없습니다.
:::

## 확인 질문

:::check[왼쪽으로 가는 파동도 되비치지 않습니까?]
그렇습니다. $V$가 짝함수이므로 $\psi(-x)$도 해이고, 이것은 오른쪽에서 들어와 왼쪽으로 모두 지나가는 파동입니다.
:::

:::check[비르만–슈윙거 방법의 세는 공식에서 이 우물의 묶인 상태의 수는 얼마입니까?]
(2)에 의해 음의 고윳값은 $-\frac12$ 하나이고 중복도가 $1$이므로 $1$입니다. $q_V(u) = \frac12\lVert \mathsf{a}u \rVert^2 - \frac12\lVert u \rVert^2$이라는 식에서는 바닥 상태의 에너지가 $-\frac12$이라는 것도 바로 보입니다.
:::
