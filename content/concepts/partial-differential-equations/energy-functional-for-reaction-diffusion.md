---
title: 반응확산 방정식의 에너지
title_en: The Energy of a Reaction–Diffusion Equation
aliases: [반응확산 방정식의 에너지 범함수, 에너지가 줄어드는 빠르기, 기울기 흐름, energy functional, gradient flow, energy dissipation identity, gradient structure of a reaction-diffusion equation]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35K58", "35B40", "35A15"]
level: grad
summary: 방정식이 하나인 반응확산 방정식에는 시간이 가면 줄기만 하는 양이 있다. 기울기의 제곱과 반응항의 적분으로 만든 에너지이고, 줄어드는 빠르기는 시각에 대한 도함수의 제곱의 적분이다. 그래서 주기적으로 되풀이되는 해가 없고, 유계인 해는 결국 거의 멈춘다. 연립방정식에서는 반응항이 퍼텐셜에서 올 때만 같은 방법이 통한다.
requires: [reaction-diffusion-equation, reflection-method-for-reaction-diffusion, mild-solutions-of-reaction-diffusion-equations, parameter-integrals-over-open-sets, iterated-integrals-on-open-sets, mean-value-theorem, continuous-on-compact-is-uniformly-continuous, symmetry-of-mixed-partial-derivatives]
proof: full
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "2절 식 (2.1) (p.4), 식 (2.4)와 그 뒤의 문단 (p.5)"
    checked: original
    note: "출처의 공간은 직선 전체이고 V(u) = −∫f 이다. (2.1)이 이 항목의 E 에, (2.4)가 (1)의 식에 해당한다. 출처는 (2.4)를 직접 계산하면 나오는 잘 알려진 식으로 적고, 그 까닭으로 방정식이 E 의 기울기 흐름이라는 것을 든다. 구간과 상자에서의 진술 (1)–(7)과 증명은 이 사이트에서 썼다."
  - ref: li-quan-xu-strang-splitting-allen-cahn
    loc: "1절 식 (1.1), (1.2) (p.1), 식 (1.5), (1.6) (p.2)"
    checked: original
    note: "출처는 주기 경계조건의 정육면체에서 앨런–칸 방정식의 매끄러운 해의 에너지가 늘지 않는다는 것 (1.5)를 적는다. 출처의 f 와 F 는 이 항목의 것과 부호가 반대이다. 이중 우물 퍼텐셜 (1.2)에서 나오는 반응항 u − u³ 은 예시 '에너지가 막는 길'의 반응항과 같고, 출처의 F 는 이 항목의 −F 에 상수 1/4 을 더한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathsf{B} = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j\}$는 열린 상자이고($n = 1$이면 구간), 면마다 디리클레 면인지 노이만 면인지 정해져 있다. $f : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이고, 디리클레 면이 하나라도 있으면 $f(0) = 0$이다. $F(s) = \int_0^s f$라 하자. [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \operatorname{lap} u + f(u)$의 상자의 문제의 해와 $C^{2,1}(\overline{\mathsf{B}} \times (0, T])$은 [[reflection-method-for-reaction-diffusion|반사법]]의 것이다.

$k \in \{1, 2\}$일 때 $v \in C^k(\overline{\mathsf{B}})$라는 것은 $v : \overline{\mathsf{B}} \to \mathbb{R}$가 연속이고 $\mathsf{B}$에서 $k$번 연속미분가능하며 $k$계까지의 편도함수가 모두 $\overline{\mathsf{B}}$의 연속함수로 늘어난다는 뜻이다. 늘어난 함수도 같은 기호로 쓴다. $v \in C^1(\overline{\mathsf{B}})$의 **에너지**를
$$
\begin{aligned}
&E(v) \\
&\ = \int_{\mathsf{B}} \Bigl(\tfrac{1}{2}\lVert \operatorname{grad} v \rVert^2 - F(v)\Bigr)\,dx
\end{aligned}
$$
로 정한다. $u$가 $[0, T]$에서 상자의 문제의 해이면 $0 < t \le T$에서 $E(u(t)) = E(u(\cdot, t))$로 쓴다. 다음이 성립한다.

1. (**줄어드는 빠르기**) $E(u(t))$는 $(0, T]$에서 연속미분가능하고($t = T$에서는 왼쪽 미분계수)
   $$
   \frac{d}{dt}E(u(t)) = -\int_{\mathsf{B}} (\partial_tu(x, t))^2\,dx
   $$
   이다.
2. (**에너지 등식**)
   - (i) $0 < \tau \le t \le T$이면
     $$
     \begin{aligned}
     &E(u(t)) \\
     &\quad + \int_\tau^t \int_{\mathsf{B}} (\partial_tu)^2\,dx\,ds \\
     &\ = E(u(\tau))
     \end{aligned}
     $$
     이다.
   - (ii) 모든 면이 노이만 면이거나 모든 면이 디리클레 면이라 하자. 처음 값 $u_0$이 $C^1(\overline{\mathsf{B}})$에 들고, 노이만 면이면 그 위에서 $\partial_\nu u_0 = 0$이라 하자. 그러면 $t \to 0$일 때 $E(u(t)) \to E(u_0)$이고, (i)은 $\tau = 0$일 때도 성립한다. 이때 $s$에 대한 적분은 $0$에서 이상적분이다.
3. (**되풀이되는 해는 멈춰 있다**) $0 < \tau < t \le T$이고 $u(\cdot, \tau) = u(\cdot, t)$이면 $u$는 $[\tau, t]$에서 시각에 따르지 않고, $u(\cdot, \tau)$는 정상해이다. 따라서 시각에 대하여 주기적인 해는 모두 정상해이다.
4. (**유계인 해**) $u$가 모든 $T$에서 상자의 문제의 해이고 모든 점에서 $\alpha \le u \le \beta$라 하자. $[\alpha, \beta]$에서 $F$의 최댓값을 $F_*$, $\mathsf{B}$의 부피를 $|\mathsf{B}|$라 하면 모든 $t > 0$에서 $E(u(t)) \ge -F_*|\mathsf{B}|$이고, $t \to \infty$일 때 $E(u(t))$는 수렴하며, 모든 $\tau > 0$에서
   $$
   \begin{aligned}
   &\int_\tau^\infty \int_{\mathsf{B}} (\partial_tu)^2\,dx\,ds \\
   &\quad \le E(u(\tau)) + F_*|\mathsf{B}| < \infty
   \end{aligned}
   $$
   이다.
5. (**정상해는 에너지가 멈추는 곳이다**) $U \in C^2(\overline{\mathsf{B}})$가 디리클레 면에서 $0$이고 노이만 면에서 $\partial_\nu U = 0$이라 하자. $\eta \in C^1(\overline{\mathsf{B}})$가 디리클레 면에서 $0$이면
   $$
   \begin{aligned}
   &\frac{d}{ds}E(U + s\eta)\Big|_{s = 0} \\
   &\ = -\int_{\mathsf{B}} \bigl(\operatorname{lap} U + f(U)\bigr)\eta\,dx
   \end{aligned}
   $$
   이다. $U$가 정상해인 것은 정확히 이런 모든 $\eta$에서 왼쪽이 $0$일 때이다.
6. (**연립방정식**) $f = (f_1, \dots, f_m) : \mathbb{R}^m \to \mathbb{R}^m$이 국소 립시츠이고 $d_1, \dots, d_m > 0$이며, 디리클레 면이 있으면 $f(0) = 0$이라 하자.
   - (i) 연속미분가능한 $\Phi : \mathbb{R}^m \to \mathbb{R}$와 양수 $c_1, \dots, c_m$이 있어 모든 $i$에서 $c_if_i = \partial_i\Phi$이면, $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$의 상자의 문제의 해에 대하여
     $$
     \begin{aligned}
     &E_\Phi(u) = -\int_{\mathsf{B}} \Phi(u)\,dx \\
     &\ + \sum_i \frac{c_id_i}{2}\int_{\mathsf{B}} \lVert \operatorname{grad} u_i \rVert^2\,dx
     \end{aligned}
     $$
     는 $(0, T]$에서 연속미분가능하고 도함수는 $-\sum_i c_i\int_{\mathsf{B}} (\partial_tu_i)^2\,dx$이다. 따라서 (3)이 그대로 성립한다.
   - (ii) $m = 2$이고 $f$가 연속미분가능하며 어느 점에서 $\partial_2f_1 \cdot \partial_1f_2 < 0$이면 (i)과 같은 $\Phi$, $c_1$, $c_2$는 없다.
7. (**상자 위의 부분적분**) $v \in C^2(\overline{\mathsf{B}})$, $w \in C^1(\overline{\mathsf{B}})$이고 모든 면의 모든 점에서 $w\,\partial_\nu v = 0$이면
   $$
   \begin{aligned}
   &\int_{\mathsf{B}} \langle \operatorname{grad} v, \operatorname{grad} w \rangle\,dx \\
   &\quad = -\int_{\mathsf{B}} w\operatorname{lap} v\,dx
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\mathsf{B} = \{x \in \mathbb{R}^n : 0 < x_j < \ell_j\}$ be an open box (an interval if $n = 1$), each face being declared a Dirichlet or a Neumann face. Let $f : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz, with $f(0) = 0$ if there is a Dirichlet face, and $F(s) = \int_0^s f$. Solutions of the box problem for $\partial_tu = \operatorname{lap} u + f(u)$ and $C^{2,1}(\overline{\mathsf{B}} \times (0, T])$ are those of the item on the reflection method.

For $k \in \{1, 2\}$, $v \in C^k(\overline{\mathsf{B}})$ means that $v : \overline{\mathsf{B}} \to \mathbb{R}$ is continuous, $k$ times continuously differentiable on $\mathsf{B}$, and that all partial derivatives up to order $k$ extend to continuous functions on $\overline{\mathsf{B}}$, denoted by the same symbols. The **energy** of $v \in C^1(\overline{\mathsf{B}})$ is $E(v) = \int_{\mathsf{B}} (\frac{1}{2}\lVert \operatorname{grad} v \rVert^2 - F(v))\,dx$. If $u$ solves the box problem on $[0, T]$, write $E(u(t)) = E(u(\cdot, t))$ for $0 < t \le T$. Then:

1. (**Rate of decrease**) $E(u(t))$ is continuously differentiable on $(0, T]$ (from the left at $t = T$), with derivative $-\int_{\mathsf{B}} (\partial_tu(x, t))^2\,dx$.
2. (**Energy identity**) (i) If $0 < \tau \le t \le T$, then $E(u(t)) + \int_\tau^t \int_{\mathsf{B}} (\partial_tu)^2\,dx\,ds = E(u(\tau))$. (ii) Let all faces be Neumann faces or all faces be Dirichlet faces. Let the initial value $u_0$ be in $C^1(\overline{\mathsf{B}})$, with $\partial_\nu u_0 = 0$ on the faces in the Neumann case. Then $E(u(t)) \to E(u_0)$ as $t \to 0$, and (i) also holds for $\tau = 0$, the integral in $s$ being improper at $0$.
3. (**A solution that returns is at rest**) If $0 < \tau < t \le T$ and $u(\cdot, \tau) = u(\cdot, t)$, then $u$ does not depend on time on $[\tau, t]$ and $u(\cdot, \tau)$ is a steady state. Hence every solution that is periodic in time is a steady state.
4. (**Bounded solutions**) Let $u$ solve the box problem for every $T$ and $\alpha \le u \le \beta$ everywhere. Let $F_*$ be the maximum of $F$ on $[\alpha, \beta]$ and $|\mathsf{B}|$ the volume of $\mathsf{B}$. Then $E(u(t)) \ge -F_*|\mathsf{B}|$ for all $t > 0$, $E(u(t))$ converges as $t \to \infty$, and $\int_\tau^\infty \int_{\mathsf{B}} (\partial_tu)^2\,dx\,ds \le E(u(\tau)) + F_*|\mathsf{B}| < \infty$ for all $\tau > 0$.
5. (**Steady states are where the energy is stationary**) Let $U \in C^2(\overline{\mathsf{B}})$ vanish on the Dirichlet faces and satisfy $\partial_\nu U = 0$ on the Neumann faces. If $\eta \in C^1(\overline{\mathsf{B}})$ vanishes on the Dirichlet faces, then $\frac{d}{ds}E(U + s\eta)|_{s = 0} = -\int_{\mathsf{B}} (\operatorname{lap} U + f(U))\eta\,dx$. $U$ is a steady state if and only if the left side is $0$ for all such $\eta$.
6. (**Systems**) Let $f = (f_1, \dots, f_m) : \mathbb{R}^m \to \mathbb{R}^m$ be locally Lipschitz and $d_1, \dots, d_m > 0$, with $f(0) = 0$ if there is a Dirichlet face. (i) If there are a continuously differentiable $\Phi : \mathbb{R}^m \to \mathbb{R}$ and positive $c_1, \dots, c_m$ with $c_if_i = \partial_i\Phi$ for all $i$, then for a solution of the box problem for $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ the quantity $E_\Phi(u) = \int_{\mathsf{B}} (\sum_i \frac{c_id_i}{2}\lVert \operatorname{grad} u_i \rVert^2 - \Phi(u))\,dx$ is continuously differentiable on $(0, T]$ with derivative $-\sum_i c_i\int_{\mathsf{B}} (\partial_tu_i)^2\,dx$. Hence (3) holds as it stands. (ii) If $m = 2$, $f$ is continuously differentiable and $\partial_2f_1 \cdot \partial_1f_2 < 0$ at some point, there are no $\Phi$, $c_1$, $c_2$ as in (i).
7. (**Integration by parts on a box**) If $v \in C^2(\overline{\mathsf{B}})$, $w \in C^1(\overline{\mathsf{B}})$ and $w\,\partial_\nu v = 0$ at every point of every face, then $\int_{\mathsf{B}} \langle \operatorname{grad} v, \operatorname{grad} w \rangle\,dx = -\int_{\mathsf{B}} w\operatorname{lap} v\,dx$.
:::

## 직관

산비탈에 공을 놓고 끈적한 꿀 속에서 굴려 봅시다. 공은 가장 가파른 쪽으로 천천히 내려가고, 한 번 지나온 높이로 되돌아가지 않습니다. 반응확산 방정식 하나가 움직이는 모습이 이와 같습니다. 높이의 구실을 하는 것이 에너지 $E$입니다.

$E$의 두 부분은 서로 다른 것을 바랍니다. $\frac{1}{2}\lVert \operatorname{grad} u \rVert^2$의 적분은 $u$가 고르게 펴질수록 작아지고, $-F(u)$의 적분은 $u$가 $F$가 큰 값에 있을수록 작아집니다. 앞의 것은 확산이 하는 일이고 뒤의 것은 반응이 하는 일입니다. 둘이 타협하며 $E$를 줄여 가는 것이 이 방정식입니다.

줄어드는 빠르기가 바로 $\partial_tu$의 제곱의 적분이라는 데에 힘이 있습니다. 조금이라도 움직이면 높이를 잃습니다. 그래서 한 바퀴 돌아 제자리로 오는 일이 있을 수 없고, 내려갈 바닥이 있으면 잃을 수 있는 높이에 한도가 있습니다.

성분이 둘이면 이런 높이가 없을 수 있습니다. 한쪽이 다른 쪽을 키우고 그 다른 쪽이 이쪽을 억누르면 둘은 서로를 쫓아 빙빙 돌기도 합니다. 도는 길에는 높이를 매길 수 없습니다.

## 증명

:::idea
$E$의 두 시각에서의 차를 두 값의 차와 두 값의 합의 곱으로 쓴다. 그러면 $\partial_t\operatorname{grad} u$가 있는지 묻지 않고도 부분적분할 수 있다. 처음 시각까지의 연속은 열흐름의 부분과 반응의 부분을 나누어 본다.
:::

:::hint
벡터 $a$, $b$에 대하여 $\lVert a \rVert^2 - \lVert b \rVert^2 = \langle a - b, a + b \rangle$이다. $a = \operatorname{grad} u(s)$, $b = \operatorname{grad} u(t)$로 둔다.
:::

:::hint
(2)의 (ii)에서는 $f$를 $0$으로 바꾼 문제의 해 $h$를 빼 본다. $u - h$의 크기는 $t$의 상수배로, 그 기울기는 $\sqrt{t}$의 상수배로 눌린다.
:::

:::hint
(6)의 (ii)에서는 $\partial_2\partial_1\Phi = \partial_1\partial_2\Phi$를 쓴다.
:::

:::proof
**7의 증명.** [[iterated-integrals-on-open-sets|반복적분]]의 (2)와 (3)에 의해 유계인 연속함수의 $\mathsf{B}$ 위의 적분은 $x_j$에 대한 적분을 먼저 해도 된다. 나머지 좌표를 안쪽에 고정하면
$$
\begin{aligned}
&\int_0^{\ell_j} \bigl(\partial_jv\,\partial_jw + w\,\partial_j\partial_jv\bigr)\,dx_j \\
&\quad = w\,\partial_jv\big|_{x_j = \ell_j} - w\,\partial_jv\big|_{x_j = 0} = 0
\end{aligned}
$$
이다. 면 $x_j = 0$에서 $\partial_\nu v = -\partial_jv$, 면 $x_j = \ell_j$에서 $\partial_\nu v = \partial_jv$이기 때문이다. 나머지 좌표로 적분하고 $j$에 대하여 더하면 (7)이다.

**1의 증명.** $t \in (0, T]$를 고정하고 $s \in (0, T]$, $s \ne t$가 $t$로 간다고 하자. $u(s) = u(\cdot, s)$로 쓰고 $q_s = \dfrac{u(s) - u(t)}{s - t}$라 하자. 디리클레 면에서 $q_s = 0$이고 노이만 면에서 $\partial_\nu(u(s) + u(t)) = 0$이므로, 첫 힌트와 (7)에 의해
$$
\begin{aligned}
&\frac{E(u(s)) - E(u(t))}{s - t} \\
&\ = -\frac{1}{2}\int_{\mathsf{B}} q_s\operatorname{lap}\bigl(u(s) + u(t)\bigr)\,dx \\
&\quad - \int_{\mathsf{B}} \frac{F(u(s)) - F(u(t))}{s - t}\,dx
\end{aligned}
$$
이다. $u$, $\operatorname{lap} u$, $\partial_tu$는 콤팩트 집합 $\overline{\mathsf{B}} \times [\frac{t}{2}, T]$에서 연속이므로 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이다. 따라서 $x$에 대하여 고르게 $\operatorname{lap}(u(s) + u(t)) \to 2\operatorname{lap} u(t)$이다. [[mean-value-theorem|평균값 정리]]에 의해 $q_s(x)$는 $s$와 $t$ 사이의 어느 시각에서의 $\partial_tu(x, \cdot)$의 값이고, $F(u(x, \cdot))$의 차의 몫은 그런 시각에서의 $f(u)\partial_tu$의 값이므로, 둘도 고르게 $\partial_tu(t)$와 $f(u(t))\partial_tu(t)$로 간다. 그래서 극한은
$$
\begin{aligned}
&-\int_{\mathsf{B}} \partial_tu\,\bigl(\operatorname{lap} u + f(u)\bigr)\,dx \\
&\quad = -\int_{\mathsf{B}} (\partial_tu)^2\,dx
\end{aligned}
$$
이다. 오른쪽은 [[parameter-integrals-over-open-sets|매개변수 적분]]의 (1)에 의해 $t$의 연속함수이다.

**2의 증명.** (i)은 (1)을 적분한 것이다.

(ii) $|u| \le M$이라 하고 $|s| \le M$에서 $|f(s)|$의 최댓값을 $A$라 하자. $h$를 반응항이 $0$이고 처음 값과 경계조건이 $u$와 같은 상자의 문제의 해라 하자. 반응항 $0$은 홀함수이므로 반사법의 (1)과 (2)에 의해 $h$는 모든 시각에 있고 $h(x, t) = (\mathsf{H}_tu_0^\sharp)(x)$이다. $\mathsf{H}_t$는 [[mild-solutions-of-reaction-diffusion-equations|전체 공간의 열흐름]]이고 $u_0^\sharp$은 반사로 넓힌 처음 값이다.

*$h$의 기울기.* 노이만 면에서는 짝함수로, 디리클레 면에서는 홀함수로 넓힌다. 노이만 면에서는 법선 방향의 도함수가 $0$이고, 디리클레 면에서는 $u_0$과 면을 따라가는 도함수가 $0$이므로 $u_0^\sharp$은 $\mathbb{R}^n$에서 연속미분가능하고 그 편도함수는 유계이다. $(\mathsf{H}_tu_0^\sharp)(x)$를 $\int \mathsf{K}^n_{4\pi t}(y)u_0^\sharp(x - y)\,dy$로 쓰고 매개변수 적분의 (2)로 적분 안에서 미분하면 $\partial_jh(\cdot, t) = \mathsf{H}_t(\partial_ju_0^\sharp)$이다. 적분방정식의 해의 (가)에 의해 이것은 $\mathbb{R}^n \times [0, \infty)$에서 연속이고 $t = 0$에서의 값이 $\partial_ju_0^\sharp$이다. $\overline{\mathsf{B}} \times [0, 1]$에서 고르게 연속이므로 $t \to 0$일 때 $\overline{\mathsf{B}}$에서 고르게 $\partial_jh(\cdot, t) \to \partial_ju_0$이다.

*$w = u - h$의 기울기.* $w$는 $t = 0$에서 $0$이고 경계조건을 만족하며 $\partial_tw = \operatorname{lap} w + f(u)$, $|f(u)| \le A$이다. $At$와 $-At$는 열원이 $f(u)$인 이 방정식의 윗해와 아랫해이고, 디리클레 면에서 $-At \le 0 \le At$, 노이만 면에서 $\partial_\nu(\pm At) = 0$이므로 반사법의 (5)의 (i)에 의해 $|w| \le At$이다. 디리클레 면에서 $f(u) = f(0) = 0$이므로, $0 < t \le T$일 때 반사법의 (3)의 (ii)를 $[0, t]$에서 $R = \frac{\sqrt{t}}{2}$, 크기의 상계 $At$로 쓸 수 있고
$$
\begin{aligned}
|\partial_jw(x, t)| &\le C\Bigl(\frac{2At}{\sqrt{t}} + \frac{A\sqrt{t}}{2}\Bigr) \\
&\le 3CA\sqrt{t}
\end{aligned}
$$
이다($A = 0$이면 $w = 0$이다). 따라서 $\overline{\mathsf{B}}$에서 고르게 $\operatorname{grad} u(\cdot, t) \to \operatorname{grad} u_0$이고 $u(\cdot, t) \to u_0$이므로 $E(u(t)) \to E(u_0)$이다. (i)에서 $\tau \to 0$으로 보내면 나머지를 얻는다.

**3의 증명.** (2)의 (i)에 의해 $\int_\tau^t \int_{\mathsf{B}} (\partial_tu)^2 = 0$이다. 피적분함수는 연속이고 $0$ 이상이므로 $[\tau, t]$에서 $\partial_tu = 0$이다. 그러면 방정식에서 $\operatorname{lap} u + f(u) = 0$이다. $u$가 주기가 $\varrho > 0$인 해이면 모든 $\tau > 0$에서 $u(\cdot, \tau) = u(\cdot, \tau + \varrho)$이므로 $t > 0$에서 $\partial_tu = 0$이고, $u$는 $t = 0$까지 연속이므로 정상해이다.

**4의 증명.** $F(u) \le F_*$이므로 $E(u(t)) \ge -F_*|\mathsf{B}|$이다. (1)에 의해 $E(u(t))$는 증가하지 않고 아래로 유계이므로 수렴한다. (2)의 (i)에서 $t \to \infty$로 보내면 부등식을 얻는다.

**5의 증명.** $E(U + s\eta)$의 첫 부분은 $s$의 이차식이고 $s = 0$에서의 미분계수는 $\int_{\mathsf{B}} \langle \operatorname{grad} U, \operatorname{grad}\eta \rangle$이다. 둘째 부분은 매개변수 적분의 (4)에 의해 적분 안에서 미분할 수 있고 미분계수는 $-\int_{\mathsf{B}} f(U)\eta$이다. 디리클레 면에서 $\eta = 0$, 노이만 면에서 $\partial_\nu U = 0$이므로 (7)이 식을 준다. $U$가 정상해이면 오른쪽은 $0$이다. 거꾸로 $g = \operatorname{lap} U + f(U)$가 $\mathsf{B}$의 어느 점 $p$에서 $0$이 아니라 하자. $g$의 부호가 $p$에서와 같은 상자 $\{x : |x_j - p_j| < r\} \subseteq \mathsf{B}$가 있다. 이 상자에서 $\eta(x) = \prod_j (r^2 - (x_j - p_j)^2)^2$이고 밖에서 $0$인 $\eta$는 $C^1(\overline{\mathsf{B}})$에 들고 모든 면에서 $0$이며 $\int_{\mathsf{B}} g\eta \ne 0$이다.

**6의 증명.** (i) $c_id_i\operatorname{lap} u_i + \partial_i\Phi(u) = c_i\partial_tu_i$이다. (1)의 증명에서 기울기의 부분은 성분마다 그대로 하고, $\Phi(u(x, \cdot))$의 도함수가 $\sum_i \partial_i\Phi(u)\partial_tu_i$라는 것을 쓰면 된다. (3)의 증명도 그대로이다.

(ii) 그런 $\Phi$가 있으면 $\partial_i\Phi = c_if_i$가 연속미분가능하므로 $\Phi$는 두 번 연속미분가능하고, [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]에 의해 $c_1\partial_2f_1 = c_2\partial_1f_2$이다. $c_1, c_2 > 0$이므로 모든 점에서 $\partial_2f_1 \cdot \partial_1f_2 \ge 0$이 되어 가정에 어긋난다.
:::

## 예시와 반례

:::example[손으로 확인하기]
$\mathsf{B} = (0, \pi)$, 디리클레 조건, $f(s) = as$라 합시다. $u(x, t) = e^{(a - 1)t}\sin x$가 해이고 $F(s) = \frac{a}{2}s^2$입니다. $\int_0^\pi \sin^2 x\,dx = \int_0^\pi \cos^2 x\,dx = \frac{\pi}{2}$이므로
$$
\begin{aligned}
E(u(t)) &= \frac{\pi}{4}(1 - a)\,e^{2(a - 1)t}, \\
\frac{d}{dt}E(u(t)) &= -\frac{\pi}{2}(1 - a)^2e^{2(a - 1)t}
\end{aligned}
$$
입니다. $\partial_tu = (a - 1)u$이므로 오른쪽은 $-\int_0^\pi (\partial_tu)^2\,dx$와 같습니다. $a > 1$이면 에너지는 $-\infty$로 갑니다. 이때 해는 유계가 아니므로 (4)와 어긋나지 않습니다.
:::

:::example[에너지가 막는 길]
$\mathsf{B} = (0, 2\pi)$, 노이만 조건, $f(s) = s - s^3$이라 합시다. $F(s) = \frac{s^2}{2} - \frac{s^4}{4}$의 최댓값은 $s = \pm1$에서 $\frac{1}{4}$이므로 어느 함수의 에너지도 $-\frac{\pi}{2}$ 이상이고, 상수 $1$과 $-1$의 에너지가 꼭 그 값입니다. 상수 $0$의 에너지는 $0$입니다.

$u_0(x) = \cos\frac{x}{2}$에서 출발합시다. $\int_0^{2\pi} \cos^2\frac{x}{2}\,dx = \pi$, $\int_0^{2\pi} \cos^4\frac{x}{2}\,dx = \frac{3\pi}{4}$이고 기울기의 제곱의 적분은 $\frac{\pi}{4}$이므로
$$
E(u_0) = \frac{\pi}{8} - \frac{\pi}{2} + \frac{3\pi}{16} = -\frac{3\pi}{16}
$$
입니다. $u_0'(0) = u_0'(2\pi) = 0$이므로 (2)의 (ii)에 의해 모든 $t > 0$에서 $E(u(t)) \le -\frac{3\pi}{16}$입니다. 그래서 $\int_0^{2\pi} F(u)\,dx \ge \frac{3\pi}{16}$이고, $F(s) \le \frac{s^2}{2}$이므로 $\max_x |u(x, t)| \ge \frac{\sqrt{3}}{4}$입니다. 해는 상수 $0$으로 꺼질 수 없습니다. 방정식을 풀지 않고 처음 값의 에너지만 재어 얻은 결론입니다.
:::

:::counterexample[도는 연립방정식]
$f_1 = -u_2$, $f_2 = u_1$인 연립방정식을 노이만 조건의 상자에서 봅시다. 자리에 관계없는 $u = (\cos t, \sin t)$가 해이고, 주기가 $2\pi$이며 멈추지 않습니다. $\partial_2f_1 \cdot \partial_1f_2 = -1 < 0$이므로 (6)의 (ii)에 해당합니다. 이 방정식에는 (6)의 (i)의 꼴뿐 아니라, 정상해가 아닌 모든 해를 따라 순감소하는 어떤 양도 있을 수 없습니다. 해가 한 바퀴 돌아오면 양도 처음 값으로 돌아와야 하기 때문입니다.
:::

## 확인 질문

:::check[(1)에서 $\partial_t\operatorname{grad} u$가 있다고 가정하고 적분 안에서 바로 미분하면 안 됩니까?]
이 항목이 쓰는 정리들이 해에 대하여 보장하는 것은 $C^{2,1}$까지입니다. $x$로 한 번, $t$로 한 번 미분한 것은 여기에 들지 않습니다. 두 시각의 차를 곱으로 나누어 쓰면 $\partial_tu$와 $\operatorname{lap} u$만으로 충분합니다.
:::

:::check[바깥에서 주기적으로 힘을 주는 방정식 $\partial_tu = \operatorname{lap} u - u + \cos t$에는 주기해가 있습니다. (3)과 어긋납니까?]
어긋나지 않습니다. 자리에 관계없는 해 $u = \frac{1}{2}(\cos t + \sin t)$가 노이만 조건의 주기해입니다. 그러나 반응항이 $t$에 직접 따르므로 이 항목의 방정식이 아닙니다. $F$가 시각에 따라 바뀌면 (1)의 식에 $-\int_{\mathsf{B}} (\partial_tF)(u, t)\,dx$라는 항이 하나 더 생기고 에너지는 늘 수도 있습니다.
:::
