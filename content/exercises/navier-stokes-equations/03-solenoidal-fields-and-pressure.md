---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[타원 그릇 속의 층밀림]
$a, b > 0$이고 $\Omega = \{x \in \mathbb{R}^2 : x_1^2/a^2 + x_2^2/b^2 < 1\}$이다. $v$는 벡터장 $(x_2, 0)$이 주는 $\mathbf{L}^2(\Omega)^2$의 원소이다.

1. $\mathbb{P}v$와, $v = \mathbb{P}v + \mathsf{D}q$인 $q$를 구하라.
2. $\lVert \mathbb{P}v \rVert^2 / \lVert v \rVert^2$을 구하라. $a = b$일 때, 그리고 옆으로 아주 긴 타원과 위아래로 아주 긴 타원에서 어떻게 되는지 말하라.
:::

:::solution
**1.** $q_0(x) = cx_1x_2$를 시험해 보자. $\operatorname{lap} q_0 = 0 = \operatorname{div}(x_2, 0)$이다. 경계의 바깥쪽 법벡터는 $(x_1/a^2, x_2/b^2)$의 방향이므로 경계 조건은
$$
c\Bigl(\frac{x_1x_2}{a^2} + \frac{x_1x_2}{b^2}\Bigr) = \frac{x_1x_2}{a^2}
$$
이고, $c = \dfrac{b^2}{a^2 + b^2}$이면 성립한다. 타원은 연결이고 경계가 매끄러우므로 사슬 영역이고([[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (5)), [[helmholtz-leray-decomposition|헬름홀츠–르레 분해]]의 (2)에 의해 $\mathbb{P}v$는
$$
w(x) = \frac{(a^2x_2,\ -b^2x_1)}{a^2 + b^2}
$$
가 주는 원소이다. 대칭에 의해 $\int_\Omega x_1x_2 = 0$이므로 $q = J_\Omega q_0$이다.

**2.** $x = (as_1, bs_2)$로 바꾸면 $\int_\Omega x_2^2 = ab^3\int_{\lvert s \rvert < 1}s_2^2 = \frac{\pi ab^3}{4}$이고 $\int_\Omega x_1^2 = \frac{\pi a^3b}{4}$이다. 따라서
$$
\begin{aligned}
\lVert \mathbb{P}v \rVert^2 &= \frac{\pi}{4}\cdot\frac{a^5b^3 + a^3b^5}{(a^2 + b^2)^2} \\
&= \frac{\pi a^3b^3}{4(a^2 + b^2)}, \\
\frac{\lVert \mathbb{P}v \rVert^2}{\lVert v \rVert^2} &= \frac{a^2}{a^2 + b^2}
\end{aligned}
$$
이다. $\lVert \mathsf{D}q \rVert^2 = c^2\frac{\pi}{4}(ab^3 + a^3b) = \frac{\pi ab^5}{4(a^2 + b^2)}$을 더하면 $\frac{\pi ab^3}{4}$이 되어 분해의 (1)과 맞는다.

$a = b$이면 정확히 절반이 남고, 남는 것은 통째로 도는 흐름 $\frac12(x_2, -x_1)$이다. $a/b \to \infty$이면 비가 $1$로 간다. 흐름이 긴 벽을 따라가므로 벽이 거의 막지 않는다. $a/b \to 0$이면 $0$으로 간다. 위아래로 긴 그릇에서 옆으로 가는 흐름은 거의 모두 벽에 막히고 압력이 그것을 지운다.
:::

:::exercise[주기 상자에서 압력이 지우는 몫]
$n = 2$이고 $u = (\sin 2x_2,\ \sin x_1)$이다.

1. $N = (u \cdot \nabla)u$를 계산하고, $N$이 주는 원소의 르레 사영을 구하라.
2. $u$가 정상 나비에–스토크스 방정식의 주기해가 되게 하는 힘 가운데 발산이 $0$이고 평균이 $0$인 것과 그때의 압력을 구하라. 압력은 평균이 $0$이 되게 잡는다.
3. 1의 결과를 [[helmholtz-decomposition-on-rn|전체 공간과 주기 상자의 헬름홀츠 분해]]의 (4)의 $\Pi_k$로 다시 확인하라.
:::

:::solution
**1.** 성분은 $u_2\partial_2u_1$과 $u_1\partial_1u_2$이므로
$$
N = (2\sin x_1\cos 2x_2,\ \cos x_1\sin 2x_2)
$$
이다. $\operatorname{div} N = 4\cos x_1\cos 2x_2$이고 $\operatorname{lap}(\cos x_1\cos 2x_2) = -5\cos x_1\cos 2x_2$이므로 $q = -\frac45\cos x_1\cos 2x_2$는 $\operatorname{lap} q = \operatorname{div} N$을 만족한다.
$$
\begin{aligned}
&\operatorname{grad} q \\
&\quad = \bigl(\tfrac45\sin x_1\cos 2x_2, \\
&\qquad\quad \tfrac85\cos x_1\sin 2x_2\bigr)
\end{aligned}
$$
를 빼면
$$
\begin{aligned}
w &= N - \operatorname{grad} q \\
&= \bigl(\tfrac65\sin x_1\cos 2x_2, \\
&\qquad -\tfrac35\cos x_1\sin 2x_2\bigr)
\end{aligned}
$$
이다. $\operatorname{div} w = \frac65\cos x_1\cos 2x_2 - \frac65\cos x_1\cos 2x_2 = 0$이고 $w$는 평균이 $0$인 주기 다항식이므로 $J_Qw \in H_{\mathrm{per}}$이다. [[helmholtz-leray-decomposition|헬름홀츠–르레 분해]]의 (3)에 의해 $\mathbb{P}J_Qw = J_Qw$, $\mathbb{P}J_Q\operatorname{grad} q = 0$이므로 $\mathbb{P}J_QN = J_Qw$이다.

**2.** $f = N - \nu\operatorname{lap} u + \operatorname{grad} p$이어야 한다. $\operatorname{lap} u = (-4\sin 2x_2, -\sin x_1)$의 발산은 $0$이다. $p = -q = \frac45\cos x_1\cos 2x_2$로 두면 $N + \operatorname{grad} p = w$이므로
$$
f = w + \nu(4\sin 2x_2,\ \sin x_1)
$$
의 발산은 $0$이고 평균도 $0$이다. 다른 압력 $p'$으로도 $\operatorname{div} f' = 0$이면 $p' - p$는 주기적인 조화함수이므로 상수이고, 평균이 $0$이므로 $p' = p$이다. 주기적인 함수 $h$가 조화함수이면 부분적분으로 $\int_Q\lvert\operatorname{grad} h\rvert^2 = -\int_Qh\operatorname{lap} h = 0$이기 때문이다.

**3.** $2\sin x_1\cos 2x_2 = \sin(x_1 + 2x_2) + \sin(x_1 - 2x_2)$이고 $2\cos x_1\sin 2x_2 = \sin(x_1 + 2x_2) - \sin(x_1 - 2x_2)$이므로
$$
\begin{aligned}
N &= \sin(x_1 + 2x_2)\,(1, \tfrac12) \\
&\quad + \sin(x_1 - 2x_2)\,(1, -\tfrac12)
\end{aligned}
$$
이다. $k = (1, 2)$이면 $\langle (1, \frac12), k \rangle = 2$이므로 $\Pi_k(1, \frac12) = (1, \frac12) - \frac25(1, 2) = (\frac35, -\frac{3}{10})$이고, $k = (1, -2)$에서는 부호만 바뀐 $(\frac35, \frac{3}{10})$이다. 다시 모으면
$$
\begin{aligned}
&\tfrac35\bigl(\sin(x_1 + 2x_2) + \sin(x_1 - 2x_2)\bigr) \\
&\quad = \tfrac65\sin x_1\cos 2x_2, \\
&-\tfrac{3}{10}\sin(x_1 + 2x_2) \\
&\qquad + \tfrac{3}{10}\sin(x_1 - 2x_2) \\
&\quad = -\tfrac35\cos x_1\sin 2x_2
\end{aligned}
$$
로 1과 같다.
:::

:::exercise[원기둥을 비켜 가는 흐름]
$a, U > 0$이고 $r = \lvert x \rvert > a$에서
$$
\psi(x) = U\Bigl(1 - \frac{a^2}{r^2}\Bigr)x_2
$$
이다. $u = \nabla^\perp\psi$라 하자.

1. $u$가 먼 곳에서 $(U, 0)$으로 가고 원기둥 $r = a$를 뚫지 않음을 보여라. 소용돌이도는 얼마인가?
2. $u$가 어떤 압력과 함께, 힘이 $0$이고 $\nu > 0$인 나비에–스토크스 방정식의 정상해이기도 함을 보여라. 그런데도 $a = 5\ \mathrm{cm}$인 기둥 둘레의 물의 흐름을 이것으로 나타낼 수 없는 까닭은 무엇인가?
3. $a = 5\ \mathrm{cm}$, $U = 0.2\ \mathrm{m/s}$일 때 점 $(0, a)$와 $(0, 2a)$를 잇는 선분을 지나가는 유량을 깊이 $1\ \mathrm{m}$마다 구하라. 기둥이 없을 때는 얼마인가?
4. 1의 조건을 만족하는 소용돌이도가 $0$인 흐름은 이것뿐인가?
:::

:::solution
**1.** 극좌표로 $\Psi = U(r - \frac{a^2}{r})\sin\theta$이므로 [[stream-function-in-the-plane|평면의 흐름 함수]]의 (5)의 (i)에서
$$
\begin{aligned}
u_r &= U\Bigl(1 - \frac{a^2}{r^2}\Bigr)\cos\theta, \\
u_\theta &= -U\Bigl(1 + \frac{a^2}{r^2}\Bigr)\sin\theta
\end{aligned}
$$
이다. $r = a$에서 $u_r = 0$이고, $r \to \infty$에서 $U(\cos\theta, -\sin\theta)$, 곧 $(U, 0)$으로 간다. $x_2$와 $x_2/r^2$은 조화함수이므로 소용돌이도 $-\operatorname{lap}\psi$는 $0$이다.

**2.** $\operatorname{lap}\psi = 0$이므로 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (3)의 (i)을 $F = \Phi = 0$으로 쓰면 $(u \cdot \nabla)u = \operatorname{grad}\frac12\lvert u \rvert^2$이다. $u$의 성분은 조화함수의 편도함수라서 $\operatorname{lap} u = 0$이다. 따라서 $p = -\frac12\lvert u \rvert^2$과 함께 모든 $\nu$에서 정상해이다.

맞지 않는 것은 방정식이 아니라 벽의 조건이다. 기둥의 꼭대기 $(0, a)$에서 속도는 $(2U, 0)$이다. 물은 기둥에 붙어 멈춰야 하는데 이 흐름은 먼 곳보다 두 배 빠르게 미끄러진다.

**3.** 흐름 함수의 (2)에 의해 아래에서 위로 가는 선분을 왼쪽에서 오른쪽으로 지나가는 유량은
$$
\begin{aligned}
\psi(0, 2a) - \psi(0, a) &= U\Bigl(1 - \frac14\Bigr)2a \\
&= \frac32Ua
\end{aligned}
$$
이다. 깊이 $1\ \mathrm{m}$마다 $0.015\ \mathrm{m^3/s}$이다. 기둥이 없으면 $Ua = 0.010\ \mathrm{m^3/s}$이다. 기둥에 막힌 반폭 $a$의 물이 위로 돌아가지만, 그 가운데 절반만 이 선분을 지나고 나머지는 더 바깥으로 간다.

**4.** 아니다. 실수 $c$에 대하여 $\psi + c\log r$도 조화함수이고, 더해지는 속도는 $u_\theta = -c/r$뿐이라 벽을 뚫지 않으며 먼 곳에서 $0$으로 간다. 둘레를 도는 양을 정해 주어야 흐름이 하나로 정해진다. 구멍이 있는 영역이라 생기는 일이다.
:::

:::exercise[분해와 압력의 도구 고르기]
다음마다 이 단원의 어느 결과를 쓰면 되는지 고르고, 묻는 것에 답하라. 쓸 수 없으면 까닭을 적어라.

1. 매끄러운 벽을 가진 유계 연결 영역에서 $C^1(\overline{\Omega})$의 벡터장의 르레 사영을 실제로 계산하기.
2. 공간 전체에서 콤팩트 집합 밖에서 $0$인 매끄러운 소용돌이도로 발산이 $0$인 속도를 되찾기.
3. 고리 $1 < \lvert x \rvert < 2$에서 $u = (-x_2, x_1)/\lvert x \rvert^2$에 흐름 함수가 있는지 정하기.
4. 사슬 영역인지 모르는 유계 열린집합에서, 발산이 $0$인 시험장에서 사라지는 유계인 선형함수를 압력으로 나타내기.
5. $u \in V(\Omega)$의 $\lVert \mathsf{D}u \rVert$를 소용돌이도 하나로 재기($n = 2$).
:::

:::solution
**1.** [[helmholtz-leray-decomposition|헬름홀츠–르레 분해]]의 (2)이다. $\operatorname{lap} q = \operatorname{div} v$, 경계에서 $\langle \operatorname{grad} q, \hat{n} \rangle = \langle v, \hat{n} \rangle$인 $q \in C^1(\overline{\Omega})$를 찾으면 $\mathbb{P}v = v - \operatorname{grad} q$이다. 그런 $q$를 찾았을 때의 이야기이고, 찾지 못해도 사영은 (1)에 의해 있다.

**2.** [[helmholtz-decomposition-on-rn|전체 공간과 주기 상자의 헬름홀츠 분해]]의 (5)의 (i), 비오–사바르 법칙이다. 되찾으려는 속도도 콤팩트 집합 밖에서 $0$이어야 그대로 쓸 수 있다. $\omega$만 그렇고 속도는 그렇지 않을 수 있는데, 그 진술은 이 경우를 다루지 않는다.

**3.** [[stream-function-in-the-plane|평면의 흐름 함수]]의 (1)은 별 모양 집합의 정리이므로 고리에는 쓸 수 없다. 그러나 쓸 수 없다는 것이 흐름 함수가 없다는 뜻은 아니다. 직접 찾으면 $\psi = -\log\lvert x \rvert$에서
$$
\nabla^\perp\psi = (\partial_2\psi, -\partial_1\psi) = \frac{(-x_2, x_1)}{\lvert x \rvert^2}
$$
이므로 있다. (2)에 비추어 보면, 이 흐름은 원을 따라 돌 뿐이라 구멍을 둘러싼 원을 지나가는 유량이 $0$이어서 막힐 것이 없다.

**4.** [[pressure-from-a-vanishing-functional|발산이 없는 시험함수에서 사라지는 범함수]]의 (2)와 (3)이다. 영역에 포함되는 공마다 압력이 있고, 공이 겹치는 곳에서는 두 압력이 상수만큼 다르다. 영역 전체에서 $\mathbf{L}^2(\Omega)$의 원소인 압력 하나를 주는 것은 (1)이고, 그것은 사슬 영역이라는 가정을 쓴다. 이 가정이 없으면 영역 전체의 압력의 크기를 (1)로 누를 수 없다.

**5.** [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 (5)이다. $\lVert \mathsf{D}u \rVert = \lVert \mathsf{D}_1u_2 - \mathsf{D}_2u_1 \rVert$이다. 경계에서 $0$이라는 조건이 없으면 이렇게 말할 수 없다. $u = (x_1, -x_2)$는 발산과 소용돌이도가 모두 $0$인데 $Du$의 성분의 제곱의 합은 $2$이다.
:::

:::exercise[그릇을 키울 때의 르레 사영]
$\Omega \subseteq \Omega'$은 공집합이 아닌 유계 열린집합이고, $\mathbb{P}_\Omega$, $\mathbb{P}_{\Omega'}$은 각각 $H(\Omega)$, $H(\Omega')$으로의 르레 사영이다. $v \in \mathbf{L}^2(\Omega)^n$을 성분마다 밖에서 $0$으로 늘인 것을 $\widetilde{v} \in \mathbf{L}^2(\Omega')^n$으로 쓴다.

1. $w \in H(\Omega)$이면 $\widetilde{w} \in H(\Omega')$임을 보여라.
2. $\lVert \mathbb{P}_\Omega v \rVert \le \lVert \mathbb{P}_{\Omega'}\widetilde{v} \rVert$임을 보여라.
3. $\Omega'$이 단위원판을 품는 평면의 유계 열린집합이고, $z$가 원판에서 $(x_2, 0)$이고 밖에서 $0$인 벡터장이 주는 원소라 하자. $\lVert \mathbb{P}_{\Omega'}z \rVert^2$을 위아래로 눌러라.
:::

:::solution
**1.** $\varphi \in \mathcal{V}(\Omega)$를 $0$으로 늘이면 $\mathcal{V}(\Omega')$의 원소이다. $w$는 $J_\Omega\varphi$들로 얼마든지 가까이 갈 수 있고, $0$으로 늘이는 사상은 선형이며 노름을 보존하므로([[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (i)) $\widetilde{w}$는 $J_{\Omega'}\widetilde{\varphi}$들의 폐포에 든다. 그것이 $H(\Omega')$이다.

**2.** $w = \mathbb{P}_\Omega v$라 하자. [[helmholtz-leray-decomposition|헬름홀츠–르레 분해]]의 (3)에서 $\mathbb{P}_\Omega w = w$이므로 $\lVert w \rVert^2 = \langle v, w \rangle$이다. 늘이는 사상이 내적을 보존하고 1에 의해 $\mathbb{P}_{\Omega'}\widetilde{w} = \widetilde{w}$이므로
$$
\begin{aligned}
\lVert w \rVert^2 &= \langle \widetilde{v}, \widetilde{w} \rangle \\
&= \langle \mathbb{P}_{\Omega'}\widetilde{v}, \widetilde{w} \rangle \\
&\le \lVert \mathbb{P}_{\Omega'}\widetilde{v} \rVert\lVert w \rVert
\end{aligned}
$$
이다. $w = 0$이면 할 일이 없고, 아니면 $\lVert w \rVert$로 나눈다.

**3.** 단위원판에서 $(x_2, 0)$의 르레 사영은 $\frac12(x_2, -x_1)$이다. 나머지 $\frac12(x_2, x_1)$이 $\frac12x_1x_2$의 기울기이고, $\frac12(x_2, -x_1)$은 발산이 $0$이고 벽을 뚫지 않아 $H$에 들기 때문이다([[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (3)과 분해의 (1)). 그 노름의 제곱은 $\frac14\int\lvert x \rvert^2 = \frac\pi8$이고 $\lVert z \rVert^2 = \int x_2^2 = \frac\pi4$이므로, 2와 사영의 성질에 의해
$$
\frac\pi8 \le \lVert \mathbb{P}_{\Omega'}z \rVert^2 \le \frac\pi4
$$
이다. 벽이 멀어질수록 압력이 지우는 몫은 줄거나 그대로이지만, 아래의 값은 그릇의 모양을 몰라도 보장된다.
:::

:::exercise[가는 목으로 이어진 두 방]
$n = 2$, $0 < \varepsilon < 1$, $\ell > 0$이고
$$
\begin{aligned}
A &= \{-1 < x_1 < 0,\ \lvert x_2 \rvert < \tfrac12\}, \\
B &= \{\ell < x_1 < \ell + 1,\ \lvert x_2 \rvert < \tfrac12\}, \\
N &= \{-\tfrac12 < x_1 < \ell + \tfrac12,\ \lvert x_2 \rvert < \tfrac\varepsilon2\}
\end{aligned}
$$
이며 $\Omega = A \cup N \cup B$이다.

1. $\Omega$가 사슬 영역임을 확인하라.
2. 왼쪽 방에서 $-1$, 오른쪽 방에서 $1$이고 목 $0 \le x_1 \le \ell$에서는 $x_1$의 일차함수인 연속함수를 $Q$라 하고 $q = J_\Omega Q$라 하자. 모든 $v \in \mathbf{H}^1_0(\Omega)^2$에서
   $$
   \lvert\langle q, \operatorname{div} v \rangle\rvert \le \sqrt{\frac{\varepsilon^3}{3\ell}}\,\lVert \mathsf{D}v \rVert
   $$
   임을 보여라.
3. 모든 $q \in \mathbf{L}^2_0(\Omega)$에서 $\beta\lVert q \rVert \le \sup_{v \ne 0}\langle q, \operatorname{div} v \rangle/\lVert \mathsf{D}v \rVert$인 $\beta$는 얼마보다 클 수 없는가? $\ell = 1$, $\varepsilon = 0.01$일 때의 값을 구하고 뜻을 말하라.
:::

:::solution
**1.** $A$, $N$, $B$는 유계인 볼록 열린집합이므로 어느 안쪽의 공에 대해서도 별 모양이다. $A \cap N \ne \emptyset$이고 $(A \cup N) \cap B \ne \emptyset$이므로 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 정의를 만족한다.

**2.** 먼저 $v = J_\Omega\varphi$, $\varphi \in C_c^\infty(\Omega)^2$라 하자. $Q$는 $x_1$만의 함수이므로 $\int_\Omega Q\,\partial_2\varphi_2 = 0$이다. 가로선마다 $x_1$에 대해 부분적분하면, $Q$는 연속이고 조각마다 일차이며 목의 $0 < x_1 < \ell$에서만 기울기가 $\frac2\ell$이므로
$$
\begin{aligned}
\langle q, \operatorname{div} v \rangle &= \int_\Omega Q\,\partial_1\varphi_1 \\
&= -\frac2\ell\int_0^\ell\int_{-\varepsilon/2}^{\varepsilon/2}\varphi_1\,dx_2\,dx_1
\end{aligned}
$$
이다. 목의 위아래 벽 $x_2 = \pm\frac\varepsilon2$에서 $\varphi_1 = 0$이므로 $x_2$에 대해 부분적분하면 안쪽 적분은 $-\int x_2\,\partial_2\varphi_1\,dx_2$이다. 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
&\lvert\langle q, \operatorname{div} v \rangle\rvert \\
&\ \le \frac2\ell\Bigl(\ell\int_{-\varepsilon/2}^{\varepsilon/2}x_2^2\,dx_2\Bigr)^{1/2}\lVert \mathsf{D}v \rVert \\
&\ = \frac2\ell\sqrt{\frac{\ell\varepsilon^3}{12}}\,\lVert \mathsf{D}v \rVert \\
&\ = \sqrt{\frac{\varepsilon^3}{3\ell}}\,\lVert \mathsf{D}v \rVert
\end{aligned}
$$
이다. 양쪽은 $\mathbf{H}^1(\Omega)^2$의 노름에 대해 연속이고 시험함수는 $\mathbf{H}^1_0(\Omega)^2$에서 조밀하므로 모든 $v$에서 성립한다.

**3.** $Q(\ell - x_1) = -Q(x_1)$이고 $\Omega$도 이 뒤집기로 변하지 않으므로 $q \in \mathbf{L}^2_0(\Omega)$이다. 두 방의 넓이가 $1$씩이므로 $\lVert q \rVert \ge \sqrt2$이다. 따라서
$$
\beta \le \sqrt{\frac{\varepsilon^3}{6\ell}}
$$
이다. $\ell = 1$, $\varepsilon = 0.01$이면 $4.08 \times 10^{-4}$이다. 두 방의 압력이 크게 달라도 목이 가늘면 속도 쪽에서는 그 차이를 거의 느끼지 못한다. 관으로 말하면, 가는 목에서는 큰 압력 차이가 작은 흐름을 만들 뿐이다. 뒤집어 말하면, 힘이 조금 달라질 때 두 방의 압력 차이는 크게 달라질 수 있다. $\beta > 0$인 것은 (3)이 보장하지만 그 크기는 모양에 크게 따른다.
:::

:::exercise[뾰족한 끝에서 무너지는 하한]
$\Omega = \{x \in \mathbb{R}^2 : 0 < x_1 < 1,\ \lvert x_2 \rvert < x_1^2\}$이다. $0 < \delta < 1$에 대하여 $Q_\delta(x) = \min(x_1^{-3/2}, \delta^{-3/2})$라 하고, 거기서 평균을 뺀 함수가 주는 원소를 $q_\delta \in \mathbf{L}^2_0(\Omega)$라 하자.

1. $\delta$에 따르지 않는 수 $C$가 있어 모든 $v \in \mathbf{H}^1_0(\Omega)^2$에서 $\lvert\langle q_\delta, \operatorname{div} v \rangle\rvert \le C\lVert \mathsf{D}v \rVert$임을 보여라.
2. $\delta \to 0$일 때 $\lVert q_\delta \rVert \to \infty$임을 보여라.
3. $\Omega$가 사슬 영역이 아님을 결론지어라. 압력의 크기를 누르는 데 이것이 무엇을 뜻하는가?
:::

:::solution
**1.** $v = J_\Omega\varphi$, $\varphi \in C_c^\infty(\Omega)^2$이면 충분하다. 양쪽이 $v$에 대해 연속이기 때문이다. 상수는 $\int_\Omega\operatorname{div}\varphi = 0$이므로 빼도 된다. 앞의 문제처럼 $x_1$에 대해 부분적분하고, $Q_\delta$의 미분계수가 $x_1 > \delta$에서 $-\frac32x_1^{-5/2}$, $x_1 < \delta$에서 $0$임을 쓰고, 세로선마다 $\varphi_1$의 적분을 $-\int x_2\partial_2\varphi_1\,dx_2$로 바꾸면
$$
\begin{aligned}
&\lvert\langle q_\delta, \operatorname{div} v \rangle\rvert \\
&\quad = \Bigl|\int_{\Omega,\, x_1 > \delta}\tfrac32x_1^{-5/2}x_2\,\partial_2\varphi_1\Bigr| \\
&\quad \le \Bigl(\int_\delta^1\tfrac94x_1^{-5}\cdot\tfrac23x_1^6\,dx_1\Bigr)^{1/2}\lVert \mathsf{D}v \rVert
\end{aligned}
$$
이다. 괄호 안은 $\frac32\int_\delta^1x_1\,dx_1 \le \frac34$이므로 $C = \frac{\sqrt3}{2}$이면 된다.

**2.** $\Omega$의 넓이는 $\int_0^12x_1^2\,dx_1 = \frac23$이다. $0 \le Q_\delta \le x_1^{-3/2}$이므로 $\int_\Omega Q_\delta \le \int_0^12x_1^{1/2}\,dx_1 = \frac43$이고,
$$
\int_\Omega Q_\delta^2 \ge \int_\delta^1x_1^{-3}\cdot2x_1^2\,dx_1 = 2\log\frac1\delta
$$
이다. 평균을 빼면 노름의 제곱에서 (적분의 제곱)$/$(넓이)가 줄므로
$$
\begin{aligned}
\lVert q_\delta \rVert^2 &\ge 2\log\frac1\delta - \frac{(4/3)^2}{2/3} \\
&= 2\log\frac1\delta - \frac83 \to \infty
\end{aligned}
$$
이다.

**3.** $\Omega$가 사슬 영역이면 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (3)에 의해 $\beta > 0$이 있어 모든 $\delta$에서 $\beta\lVert q_\delta \rVert \le C$이다. 2와 어긋난다. 따라서 사슬 영역이 아니고, 어떤 $\beta > 0$으로도 (3)이 성립하지 않는다. 끝으로 갈수록 통로가 길이에 견주어 너무 빨리 가늘어져서, 끝에서 한없이 커지는 압력을 벽에서 멈추는 시험장이 알아채지 못한다. 유계이고 연결인 것만으로는 이런 부등식을 쓸 수 없고, 영역의 모양에 대한 가정을 보아야 한다.
:::
