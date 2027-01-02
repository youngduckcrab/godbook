---
title: 정사각형 막대의 비틀림
title_en: Torsion of a Square Bar
aliases: [비틀림 강성, 비틀림 함수, 프란틀의 응력함수, 정사각형 단면의 비틀림, torsional rigidity, torsion function]
kind: proposition
field: partial-differential-equations
msc: ["35J05", "74K10", "35C10"]
level: grad
summary: "막대의 단면에서 −lap w = 2 를 풀어 얻는 비틀림 강성을 계산한다. 원 단면은 손으로, 정사각형 단면은 급수로 풀어 변의 네제곱의 0.1406 배를 얻는다. 시험함수 하나를 넣어 강성을 아래에서 어림하는 부등식을 증명하고, 그로부터 단면이 커지면 강성도 커진다는 것을 보인다."
requires: [rate-of-eigenfunction-expansions, weak-solution-of-the-dirichlet-problem, classical-and-weak-solutions, sobolev-space-h1-zero, poincare-friedrichs-inequality, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, polar-coordinates-in-rn, hyperbolic-cosine-and-sine, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "직사각형의 고유값 문제와 고유함수 laplace.tex:5779–5895, 푸아송 방정식의 급수해 elliptic.tex:3173–3186"
    checked: original
    note: "출처의 앞의 곳은 직사각형의 고유함수를 구하고, 뒤의 곳은 f 의 계수를 고윳값으로 나누어 −Δu = f 의 해를 적는다. (2)의 급수는 이 둘을 정사각형과 상수 f 에 쓴 것이다. 비틀림의 모형은 출처에서 가져온 것이 아니며, 이 항목의 첫머리에 가정으로 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 공집합이 아닌 유계 열린집합이다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]], $\langle\mathsf{D}v, \mathsf{D}w\rangle$와 $\lVert\mathsf{D}v\rVert$는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 것이다.

**비틀림 강성.** $-\operatorname{lap}w = 2$, 곧 $f = J_\Omega2$인 방정식의 약한 해 $w_\Omega \in \mathbf{H}^1_0(\Omega)$를 $\Omega$의 **비틀림 함수**라 하고
$$
\mathsf{T}(\Omega) = 2\langle J_\Omega1, w_\Omega\rangle
$$
를 $\Omega$의 **비틀림 강성**(torsional rigidity)이라 한다. $w_\Omega = J_\Omega w$인 $w \in \mathcal{R}^2(\Omega)$가 있으면 $\mathsf{T}(\Omega) = 2\int_\Omega w$이다.

**모형.** 단면이 $\Omega$이고 전단 계수가 $1$인 긴 막대를 단위 길이마다 작은 각 $\vartheta$만큼 비트는 데 필요한 짝힘의 크기가 $\vartheta\,\mathsf{T}(\Omega)$라는 것은 탄성론의 모형이고, 여기서는 가정으로 둔다. 단면에 구멍이 있으면 구멍의 둘레에서 조건이 달라지므로 모형은 구멍이 없는 단면에 대한 것이다. 아래의 진술은 이 모형을 쓰지 않는다.

1. (**원**) $\mathsf{T}(B(0, R)) = \dfrac{\pi R^4}{2}$이고 비틀림 함수는 $w(x) = \frac{1}{2}(R^2 - \lVert x \rVert^2)$이 준다.
2. (**정사각형**) $a > 0$이고 $Q_a = (0, a)^2$이면
   $$
   \begin{aligned}
   &\mathsf{T}(Q_a) = \frac{a^4}{3} \\
   &\ - \frac{64a^4}{\pi^5}\sum_{m\text{ 홀수}}\frac{\tanh(m\pi/2)}{m^5}
   \end{aligned}
   $$
   이고 $0.1405\,a^4 < \mathsf{T}(Q_a) < 0.1407\,a^4$이다.
3. (**아래에서 어림하기**) $v \in \mathbf{H}^1_0(\Omega)$, $v \ne 0$이면
   $$
   \mathsf{T}(\Omega) \ge \frac{4\langle J_\Omega1, v\rangle^2}{\lVert\mathsf{D}v\rVert^2}
   $$
   이고, 등호가 성립하는 것은 정확히 $v$가 $w_\Omega$의 $0$이 아닌 상수배일 때이다. $Q_a$에서 $v$를 $\sin(\pi x/a)\sin(\pi y/a)$가 주는 원소로 두면 오른쪽은 $\dfrac{128}{\pi^6}a^4$이고, 이것은 약 $0.1331\,a^4$이다.
4. (**넓이가 같은 원**) 넓이가 $a^2$인 원판의 비틀림 강성은 $\dfrac{a^4}{2\pi}$이고 $\mathsf{T}(Q_a)$보다 크다.
5. (**단면의 단조성**) $\Omega \subseteq \Omega'$이고 $\Omega'$도 $\mathbb{R}^2$의 유계 열린집합이면 $\mathsf{T}(\Omega) \le \mathsf{T}(\Omega')$이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^2$; the spaces, weak solutions and weak gradients are those of the corresponding entries.

**Torsional rigidity.** The weak solution $w_\Omega \in \mathbf{H}^1_0(\Omega)$ of $-\operatorname{lap}w = 2$ is called the **torsion function** of $\Omega$, and $\mathsf{T}(\Omega) = 2\langle J_\Omega1, w_\Omega\rangle$ its **torsional rigidity**. If $w_\Omega = J_\Omega w$ with $w \in \mathcal{R}^2(\Omega)$, then $\mathsf{T}(\Omega) = 2\int_\Omega w$.

**Model.** That the moment needed to twist a long bar with cross-section $\Omega$ and shear modulus $1$ by a small angle $\vartheta$ per unit length is $\vartheta\,\mathsf{T}(\Omega)$ is a model from elasticity, taken here as an assumption. If the cross-section has holes, the condition on their boundaries changes, so the model refers to cross-sections without holes. The statements below do not use the model.

1. (**Disc**) $\mathsf{T}(B(0, R)) = \frac{\pi R^4}{2}$, and the torsion function is given by $w(x) = \frac{1}{2}(R^2 - \lVert x \rVert^2)$.
2. (**Square**) If $a > 0$ and $Q_a = (0, a)^2$, then $\mathsf{T}(Q_a) = a^4\bigl(\frac{1}{3} - \frac{64}{\pi^5}\sum_{m\text{ odd}}\frac{\tanh(m\pi/2)}{m^5}\bigr)$ and $0.1405\,a^4 < \mathsf{T}(Q_a) < 0.1407\,a^4$.
3. (**Lower bounds**) If $v \in \mathbf{H}^1_0(\Omega)$ and $v \ne 0$, then $\mathsf{T}(\Omega) \ge \frac{4\langle J_\Omega1, v\rangle^2}{\lVert\mathsf{D}v\rVert^2}$, with equality if and only if $v$ is a nonzero multiple of $w_\Omega$. On $Q_a$, taking $v$ given by $\sin(\pi x/a)\sin(\pi y/a)$ yields $\frac{128}{\pi^6}a^4$, about $0.1331\,a^4$.
4. (**Disc of the same area**) The disc of area $a^2$ has torsional rigidity $\frac{a^4}{2\pi}$, which is greater than $\mathsf{T}(Q_a)$.
5. (**Monotonicity**) If $\Omega \subseteq \Omega'$ and $\Omega'$ is also a bounded open subset of $\mathbb{R}^2$, then $\mathsf{T}(\Omega) \le \mathsf{T}(\Omega')$.
:::

## 직관

긴 막대의 한쪽 끝을 잡고 다른 쪽 끝을 비틀면 단면은 조금씩 돌아갑니다. 이때 단면 안에 생기는 힘을 함수 $w$ 하나로 나타낼 수 있고, 그 함수가 $-\operatorname{lap}w = 2$와 테두리에서 $0$이라는 조건을 만족한다는 것이 탄성론의 모형입니다. $w$의 그래프를 단면의 테두리에 씌우고 부풀린 막으로 상상하면, 막 아래 부피의 두 배가 비틀기에 버티는 힘입니다.

그래서 막대를 튼튼하게 하려면 막이 높이 부풀 자리가 있어야 합니다. 같은 넓이라도 길쭉하거나 구석이 뾰족한 단면에서는 막이 테두리에 눌려 낮습니다. 정사각형의 구석은 재료만 차지하고 거의 일을 하지 않습니다. (4)의 비교에서 원이 더 센 까닭입니다.

급수로 정확한 값을 얻는 것과 별개로, 대강의 값을 빨리 얻는 길이 (3)입니다. 테두리에서 $0$인 함수를 아무것이나 하나 넣으면 강성의 아래 어림이 나오고, 모양이 막과 비슷할수록 값이 참값에 가깝습니다.

## 증명

:::idea
비틀림 함수의 정의를 $v$에 쓰면 $2\langle J_\Omega1, v\rangle = \langle\mathsf{D}v, \mathsf{D}w_\Omega\rangle$입니다. 여기에 코시–슈바르츠 부등식을 쓰면 (3)이고, (5)는 작은 단면의 시험함수가 큰 단면의 시험함수이기도 하다는 데서 나옵니다. 정사각형은 앞 항목의 홑급수를 적분합니다.
:::

:::hint
$\mathsf{T}(\Omega)$를 $\lVert\mathsf{D}w_\Omega\rVert$로 적어 보십시오.
:::

:::hint
$w_{Q_a}$는 단위 정사각형에서 $-\operatorname{lap}u = 1$의 해를 늘이고 상수를 곱한 것입니다.
:::

:::proof
**(1).** $w(x) = \frac{1}{2}(R^2 - \lVert x \rVert^2)$은 매끄럽고 $-\operatorname{lap}w = 2$이며 $\lVert x \rVert = R$에서 $0$이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 비틀림 함수를 준다. [[polar-coordinates-in-rn|극좌표 적분]]에 의해
$$
\begin{aligned}
\mathsf{T} &= 2\int w = 2\pi\int_0^Rr(R^2 - r^2)\,dr \\
&= 2\pi\Bigl(\frac{R^4}{2} - \frac{R^4}{4}\Bigr) = \frac{\pi R^4}{2}
\end{aligned}
$$
이다.

**(2).** [[rate-of-eigenfunction-expansions|고유함수 전개의 수렴 속도]]의 (4)의 함수 $v$는 단위 정사각형에서 $-\operatorname{lap}v = 1$이고 경계에서 $0$이다. $w(x, y) = 2a^2v(x/a, y/a)$는 $Q_a$에서 $-\operatorname{lap}w = 2$이고 경계에서 $0$이므로 (1)과 같은 까닭으로 비틀림 함수를 주고, $\mathsf{T}(Q_a) = 2\int_{Q_a}w = 4a^4\int_{Q_1}v$이다. 그 급수는 고르게 수렴하므로 항마다 적분해도 된다. 홀수 $m$에서
$$
\begin{aligned}
&\int_0^1\sin(m\pi x)\,dx = \frac{2}{m\pi}, \\
&\int_0^1\frac{\cosh(m\pi(y - \frac{1}{2}))}{\cosh(m\pi/2)}\,dy \\
&\qquad = \frac{2\tanh(m\pi/2)}{m\pi}
\end{aligned}
$$
이므로
$$
\int_{Q_1}v = \frac{1}{12} - \frac{16}{\pi^5}\sum_{m\text{ 홀수}}\frac{\tanh(m\pi/2)}{m^5}
$$
이고, $4a^4$을 곱하면 (2)의 식이다.

$m = 1, 3$의 두 항까지 써서 얻는 $\frac{1}{3} - \frac{64}{\pi^5}\bigl(\tanh\frac{\pi}{2} + \frac{1}{3^5}\tanh\frac{3\pi}{2}\bigr)$의 값은 $0.14066$과 $0.14067$ 사이이다. 나머지 항은 모두 빼는 것이고, $2m^{-5} \le \int_{m-2}^mt^{-5}\,dt$를 $m \ge 7$에 쓰면 그 합은
$$
\begin{aligned}
&\frac{64}{\pi^5}\Bigl(\frac{1}{5^5} + \frac{1}{2}\int_5^\infty\frac{dt}{t^5}\Bigr) \\
&\quad = \frac{64}{\pi^5}\Bigl(\frac{1}{3125} + \frac{1}{5000}\Bigr) < 0.00011
\end{aligned}
$$
이하이다. 따라서 $\mathsf{T}(Q_a)/a^4$은 $0.1405$와 $0.1407$ 사이이다.

**(3).** 디리클레 문제의 약한 해의 (1)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서
$$
\langle\mathsf{D}v, \mathsf{D}w_\Omega\rangle = 2\langle J_\Omega1, v\rangle \qquad (\mathrm{A})
$$
이다. $v = w_\Omega$로 두면 $\lVert\mathsf{D}w_\Omega\rVert^2 = \mathsf{T}(\Omega)$이다. 푸앵카레–프리드릭스 부등식의 (3)에 의해 $\langle\mathsf{D}v, \mathsf{D}w\rangle$는 $\mathbf{H}^1_0(\Omega)$의 내적이므로 $v \ne 0$이면 $\lVert\mathsf{D}v\rVert > 0$이고, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
4\langle J_\Omega1, v\rangle^2 \le \lVert\mathsf{D}v\rVert^2\,\mathsf{T}(\Omega)
$$
이며 등호는 $v$와 $w_\Omega$가 일차종속일 때이다. $J_\Omega2 \ne 0$이므로 $w_\Omega \ne 0$이고, $v \ne 0$인 일차종속은 $v$가 $w_\Omega$의 $0$이 아닌 상수배라는 것이다.

$v$가 $\sin(\pi x/a)\sin(\pi y/a)$가 주는 원소이면 $\langle J1, v\rangle = (2a/\pi)^2$이고, 푸앵카레–프리드릭스 부등식의 (4)에 의해 $\lVert\mathsf{D}v\rVert^2 = \frac{2\pi^2}{a^2}\cdot\frac{a^2}{4} = \frac{\pi^2}{2}$이므로 오른쪽은 $4\cdot\frac{16a^4}{\pi^4}\cdot\frac{2}{\pi^2} = \frac{128}{\pi^6}a^4$이다.

**(4).** $\pi R^2 = a^2$이면 (1)에서 $\frac{\pi R^4}{2} = \frac{a^4}{2\pi}$이고, $\frac{1}{2\pi} > 0.159 > 0.1407$이다. 원판을 옮겨도 강성은 같다.

**(5).** $\varphi \in C_c^\infty(\Omega)$를 $0$으로 늘인 함수는 $C_c^\infty(\Omega')$의 원소이고 적분과 기울기의 크기가 같다([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (5)). $\varphi \ne 0$이면 $\Omega'$에서 쓴 (3)에 의해
$$
4\Bigl(\int_\Omega\varphi\Bigr)^2 \le \mathsf{T}(\Omega')\int_\Omega\lVert\operatorname{grad}\varphi\rVert^2
$$
이다. 이 부등식은 $\langle J_\Omega1, v\rangle$와 $\lVert\mathsf{D}v\rVert$로 적은 것이고 둘 다 $\mathbf{H}^1$의 노름에 대하여 연속이며, $\mathbf{H}^1_0(\Omega)$는 이런 $\varphi$가 주는 원소 전체의 폐포이므로 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 성립한다. $v = w_\Omega$로 두면 $\mathsf{T}(\Omega)^2 \le \mathsf{T}(\Omega')\,\mathsf{T}(\Omega)$이고, $\mathsf{T}(\Omega) = \lVert\mathsf{D}w_\Omega\rVert^2 > 0$으로 나누면 결론이다.
:::

## 예시와 반례

:::example[원과 정사각형 견주기]
변이 $2$ cm인 정사각형 막대와, 재료를 같은 만큼 쓴 둥근 막대를 봅시다. 정사각형의 강성은 전단 계수를 곱하기 전에 $0.1406 \cdot 2^4 \approx 2.249\ \mathrm{cm}^4$이고, 원은 $\frac{2^4}{2\pi} \approx 2.546\ \mathrm{cm}^4$입니다. 같은 무게로 약 $13\%$ 더 셉니다.
:::

:::example[손으로 얻는 어림]
(3)에서 $v = x(a - x)y(a - y)$를 넣으면 어떨까요? $\int_0^ax(a - x)\,dx = \frac{a^3}{6}$, $\int_0^ax^2(a - x)^2\,dx = \frac{a^5}{30}$, $\int_0^a(a - 2x)^2\,dx = \frac{a^3}{3}$이므로
$$
\frac{4(a^3/6)^4}{2\cdot\frac{a^3}{3}\cdot\frac{a^5}{30}} = \frac{5}{36}a^4 \approx 0.1389\,a^4
$$
입니다. 적분 셋으로 참값 $0.1406\,a^4$에 $1.3\%$ 안으로 다가갔고, 사인 하나의 $0.1331\,a^4$보다 낫습니다. 이 다항식이 부푼 막의 모양에 더 가깝기 때문입니다.
:::

:::example[안과 밖의 원으로 끼우기]
변이 $a$인 정사각형은 반지름이 $\frac{a}{2}$인 원판을 포함하고 반지름이 $\frac{a}{\sqrt{2}}$인 원판에 포함됩니다. (1)과 (5)에 의해
$$
\frac{\pi}{32}a^4 \le \mathsf{T}(Q_a) \le \frac{\pi}{8}a^4
$$
이고, 수로는 $0.098$과 $0.393$ 사이입니다. 거칠지만 방정식을 풀지 않고 얻은 것입니다.
:::

:::counterexample[극관성모멘트로 계산하기]
원 단면에서는 $\mathsf{T} = \int\lVert x \rVert^2\,dx = \frac{\pi R^4}{2}$이기도 합니다. 그래서 단면이 무엇이든 중심에서의 거리의 제곱을 적분하면 된다고 생각하기 쉽습니다. 정사각형에서 이 적분은 $\frac{a^4}{6} \approx 0.1667\,a^4$이고 참값 $0.1406\,a^4$보다 $18\%$쯤 큽니다. 모형에서 정사각형 단면은 비틀면 평평하게 남지 않고 뒤틀리는데, 거리의 제곱만 적분한 값은 그것을 넣지 않은 것입니다.
:::

## 확인 질문

:::check[막대의 치수를 모두 두 배로 하면 비틀림 강성은 몇 배가 됩니까? 재료는 몇 배입니까?]
$w$를 늘여 $4w(x/2)$로 두면 $-\operatorname{lap} = 2$가 유지되므로 $\mathsf{T}$는 $4 \cdot 4 = 16$배이고, 단면의 넓이는 $4$배입니다. 굵은 막대 하나가 같은 무게의 가는 막대 네 개를 묶지 않고 함께 비튼 것보다 네 배 셉니다.
:::

:::check[서로 만나지 않는 두 단면 $\Omega_1$, $\Omega_2$의 합집합에서 $\mathsf{T}$는 어떻게 됩니까?]
비틀림 함수가 조각마다 따로 정해지므로 $\mathsf{T}(\Omega_1 \cup \Omega_2) = \mathsf{T}(\Omega_1) + \mathsf{T}(\Omega_2)$입니다. 정사각형을 반으로 가른 두 직사각형의 합집합은 가른 선만 빠진 정사각형이지만, (5)에 의해 강성은 커질 수 없고 실제로 많이 줄어듭니다. 가른 선에서도 막이 $0$으로 눌리기 때문입니다.
:::
