---
title: 구면 위의 정지 위상
title_en: Stationary Phase on the Sphere
aliases: [정지 위상법, 헤르글로츠 파동, 평면파의 겹침, method of stationary phase, Herglotz wave function, superposition of plane waves]
kind: theorem
field: partial-differential-equations
msc: ["41A60", "35J05", "35B40", "78A05"]
level: grad
summary: 모든 방향의 평면파를 겹친 파동은 멀리에서 들어오는 구면파와 나가는 구면파의 합처럼 보인다. 한 방향의 평면파들만 서로 지워지지 않고 남는다는 것을 상수가 있는 부등식으로 증명하고, 평면파도 두 구면파의 합이라는 말의 뜻과 초점에서의 크기를 본다.
requires: [k-times-continuously-differentiable, surface-integral-on-a-smooth-boundary, radiation-condition, orthogonal-matrix, spherical-mean-and-rotations, iterated-integrals-on-open-sets, spherical-mean-in-rn, polar-coordinates-in-rn, helmholtz-representation-formula]
proof: full
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "11.5절 식 (771)–(781) pp.215–217"
    checked: original
    note: "직선 위의 적분에서 위상의 도함수가 0 인 점 둘레만 남는다는 것을 수렴의 증명 없이 설명하고, 정지하는 점이 여럿이면 몫을 더한다고 적는다. 이 항목은 단위구면 위의 적분을 다루며, 진술의 상수와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n = 3$, $k > 0$이고 $\mathbb{S}^2$는 단위구면이다. $g : \mathbb{S}^2 \to \mathbb{C}$는 $\mathbb{R}^3 - \{0\}$에서 $\tilde{g}(x) = g(\lVert x \rVert^{-1}x)$로 정한 함수가 세 번 [[k-times-continuously-differentiable|연속미분가능]]한 것이라 하자. 구면 위의 적분은 $B(0, 1)$의 [[surface-integral-on-a-smooth-boundary|경계 위의 적분]]이다. $x \in \mathbb{R}^3$에서
$$
v_g(x) = \int_{\mathbb{S}^2}g(\omega)\,e^{ik\langle x, \omega \rangle}\,d\sigma(\omega)
$$
로 둔다. 방향이 $\omega$인 평면파에 $g(\omega)$를 곱해 모든 방향에서 더한 것이다. $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$로 쓴다. 다음이 성립한다.

1. (**두 방향만 남는다**) $g$만으로 정해지는 실수 $C_g$가 있어 모든 $x \ne 0$에서
   $$
   \begin{aligned}
   &\Bigl|v_g(x) - \frac{2\pi}{ik}\Bigl(\frac{e^{ikr}}{r}g(\hat{x}) \\
   &\qquad\qquad - \frac{e^{-ikr}}{r}g(-\hat{x})\Bigr)\Bigr| \\
   &\quad \le \frac{C_g}{(kr)^2}
   \end{aligned}
   $$
   이다.
2. (**공간 전체의 해**) $v_g$는 $\mathbb{R}^3$에서 매끄럽고 $\operatorname{lap} v_g + k^2v_g = 0$이며
   $$
   \begin{aligned}
   &\lim_{\rho \to \infty}\frac{1}{\rho}\int_{B(0, \rho)}|v_g|^2 \\
   &\quad = \frac{8\pi^2}{k^2}\int_{\mathbb{S}^2}|g|^2\,d\sigma
   \end{aligned}
   $$
   이다. $v_g$가 [[radiation-condition|방사 조건]]을 만족하는 것은 정확히 $g = 0$일 때이다.
3. (**평면파는 들어오는 파동과 나가는 파동의 합**) $d \in \mathbb{S}^2$이면, 방향이 $d$인 평면파를 반지름이 $r$인 구면에서 $g$로 잰 값은
   $$
   \begin{aligned}
   &\int_{\mathbb{S}^2}e^{ikr\langle \omega, d \rangle}g(\omega)\,d\sigma(\omega) \\
   &\ = \frac{2\pi}{ik}\Bigl(\frac{e^{ikr}}{r}g(d) \\
   &\qquad - \frac{e^{-ikr}}{r}g(-d)\Bigr) + E_r
   \end{aligned}
   $$
   이고 $|E_r| \le \dfrac{C_g}{(kr)^2}$이다. $C_g$는 (1)의 것이고 $d$와 상관없다.
4. (**초점**) $v_g(0) = \int_{\mathbb{S}^2}g\,d\sigma$이다. $g = 1$이면 $x \ne 0$에서 $v_g(x) = 4\pi\dfrac{\sin(kr)}{kr}$이고 (1)의 왼쪽은 $0$이다.
:::

:::english
Let $n = 3$, $k > 0$, $\mathbb{S}^2$ the unit sphere, and let $g : \mathbb{S}^2 \to \mathbb{C}$ be such that $\tilde{g}(x) = g(\lVert x \rVert^{-1}x)$ is three times continuously differentiable on $\mathbb{R}^3 - \{0\}$. Integrals over $\mathbb{S}^2$ are surface integrals over the boundary of $B(0, 1)$. For $x \in \mathbb{R}^3$ put
$$
v_g(x) = \int_{\mathbb{S}^2}g(\omega)\,e^{ik\langle x, \omega \rangle}\,d\sigma(\omega),
$$
the superposition of the plane waves of direction $\omega$ with weights $g(\omega)$. Write $r = \lVert x \rVert$, $\hat{x} = r^{-1}x$.

1. (**Only two directions survive**) There is a real $C_g$ depending only on $g$ such that for all $x \ne 0$
   $$
   \begin{aligned}
   &\Bigl|v_g(x) - \frac{2\pi}{ik}\Bigl(\frac{e^{ikr}}{r}g(\hat{x}) \\
   &\qquad\qquad - \frac{e^{-ikr}}{r}g(-\hat{x})\Bigr)\Bigr| \\
   &\quad \le \frac{C_g}{(kr)^2} .
   \end{aligned}
   $$
2. (**A solution on the whole space**) $v_g$ is smooth on $\mathbb{R}^3$, $\operatorname{lap} v_g + k^2v_g = 0$, and
   $$
   \begin{aligned}
   &\lim_{\rho \to \infty}\frac{1}{\rho}\int_{B(0, \rho)}|v_g|^2 \\
   &\quad = \frac{8\pi^2}{k^2}\int_{\mathbb{S}^2}|g|^2\,d\sigma .
   \end{aligned}
   $$
   $v_g$ satisfies the radiation condition if and only if $g = 0$.
3. (**A plane wave is the sum of an incoming and an outgoing wave**) For $d \in \mathbb{S}^2$ the plane wave of direction $d$, tested with $g$ on the sphere of radius $r$, gives
   $$
   \begin{aligned}
   &\int_{\mathbb{S}^2}e^{ikr\langle \omega, d \rangle}g(\omega)\,d\sigma(\omega) \\
   &\ = \frac{2\pi}{ik}\Bigl(\frac{e^{ikr}}{r}g(d) \\
   &\qquad - \frac{e^{-ikr}}{r}g(-d)\Bigr) + E_r
   \end{aligned}
   $$
   with $|E_r| \le \dfrac{C_g}{(kr)^2}$, where $C_g$ is that of (1) and does not depend on $d$.
4. (**Focus**) $v_g(0) = \int_{\mathbb{S}^2}g\,d\sigma$. For $g = 1$, $v_g(x) = 4\pi\dfrac{\sin(kr)}{kr}$ for $x \ne 0$, and the left side of (1) is $0$.
:::

## 직관

모든 방향에서 평면파가 지나가는 방을 떠올려 봅시다. 원점에서 먼 점 $x$에서 이 파동들을 더합니다. 방향 $\omega$를 조금 바꾸면 위상 $k\langle x, \omega \rangle$가 바뀌고, $kr$가 크면 아주 빠르게 바뀝니다. 그래서 이웃한 방향의 파동들은 서로 지워집니다.

지워지지 않는 방향이 있습니다. 위상이 잠깐 멈추는 곳입니다. $\langle \hat{x}, \omega \rangle$는 $\omega = \hat{x}$에서 가장 크고 $\omega = -\hat{x}$에서 가장 작으므로, 그 둘레에서는 방향을 조금 바꾸어도 위상이 거의 그대로입니다. 그곳의 파동들만 힘을 합쳐 남습니다. 산의 꼭대기에서는 한 걸음 옮겨도 높이가 거의 바뀌지 않는 것과 같습니다.

남은 두 몫 가운데 $\omega = \hat{x}$에서 온 것은 원점을 지나 $x$로 나아가는 파동이고, $\omega = -\hat{x}$에서 온 것은 $x$에서 원점으로 들어오는 파동입니다. 원천이 없는 공간에서는 들어온 만큼 나가야 하므로 둘이 늘 짝을 이룹니다.

높은 진동수에서 빛을 선으로 생각해도 되는 까닭이 여기에 있습니다. 먼 점에서는 그 점을 지나는 방향의 파동만 중요합니다. 다만 초점에서는 이 생각이 틀립니다. 원점에서는 모든 방향의 위상이 같으므로 하나도 지워지지 않고, 값이 둘레보다 훨씬 큽니다.

## 증명

:::idea
$\hat{x}$를 축으로 하는 원마다 먼저 평균하여 한 변수의 적분으로 만들고, $e^{ikr\sin t}$를 두 번 부분적분한다. 끝점에서 나오는 항이 남는 두 방향이다.
:::

:::hint
$\hat{x}$를 축으로 하는 위도 $t$의 원 위에서 $g$를 적분한 것을 $\gamma(t)$라 하면 $\gamma'(\pm\frac{\pi}{2}) = 0$이다.
:::

:::hint
$\mu = \gamma'/\cos t$의 도함수의 분자를 미분하면 $(\gamma''' + \gamma')\cos t$이다.
:::

:::proof
**(1).** *한 변수로 줄이기.* $\tilde{g}$의 차수 $3$ 이하의 편도함수는 단위구면에서 유계이다. $P$를 $Pe_3 = \hat{x}$인 [[orthogonal-matrix|직교행렬]]이라 하자([[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (4)의 (i)). $y(t_1, t_2) = (\cos t_2\cos t_1, \cos t_2\sin t_1, \sin t_2)$로 쓰고
$$
\gamma(t) = \int_0^{2\pi}g(Py(t_1, t))\,dt_1 \quad (t \in \mathbb{R})
$$
로 둔다. $\langle x, Py(t_1, t) \rangle = r\langle e_3, y(t_1, t) \rangle = r\sin t$이다. 구면 위의 적분은 $4\pi\mathsf{m}$이고 $\mathsf{m}$은 회전에 대하여 불변이므로, 그 항목의 정의와 (5)에서 적분의 순서를 바꾸어([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)) 
$$
v_g(x) = \int_{-\pi/2}^{\pi/2}\gamma(t)\cos t\;e^{ikr\sin t}\,dt
$$
를 얻는다.

*$\gamma$의 성질.* $g(Py(t_1, t)) = \tilde{g}(Py(t_1, t))$는 $(t_1, t)$의 세 번 연속미분가능한 함수이므로 $\gamma$도 그렇고, $P$가 직교행렬이므로 $|\gamma'|$, $|\gamma''|$, $|\gamma'''|$의 상한은 $P$와 상관없이 $g$로 정해지는 수 $S_1$, $S_2$, $S_3$ 이하이다. $y(t_1, \pi - t) = y(t_1 + \pi, t)$이고 $y(t_1, -\pi - t) = y(t_1 + \pi, t)$이므로 $\gamma(\pi - t) = \gamma(t) = \gamma(-\pi - t)$이다. 미분하면 $\gamma'(\frac{\pi}{2}) = \gamma'(-\frac{\pi}{2}) = 0$이다. 또 $y(t_1, \pm\frac{\pi}{2}) = \pm e_3$이므로 $\gamma(\frac{\pi}{2}) = 2\pi g(\hat{x})$, $\gamma(-\frac{\pi}{2}) = 2\pi g(-\hat{x})$이다.

*첫째 부분적분.* $\cos t\;e^{ikr\sin t}$는 $\frac{1}{ikr}e^{ikr\sin t}$의 도함수이므로
$$
\begin{aligned}
&v_g(x) \\
&\ = \frac{2\pi}{ikr}\bigl(e^{ikr}g(\hat{x}) - e^{-ikr}g(-\hat{x})\bigr) \\
&\quad - \frac{1}{ikr}\int_{-\pi/2}^{\pi/2}\gamma'(t)e^{ikr\sin t}\,dt
\end{aligned}
$$
이다.

*둘째 부분적분.* $-\frac{\pi}{2} < t < \frac{\pi}{2}$에서 $\mu(t) = \frac{\gamma'(t)}{\cos t}$로 두자. $0 \le t < \frac{\pi}{2}$이면 $|\gamma'(t)| \le S_2(\frac{\pi}{2} - t)$이고 $\cos t \ge \frac{2}{\pi}(\frac{\pi}{2} - t)$이므로 $|\mu(t)| \le \frac{\pi}{2}S_2$이다. 또
$$
\mu'(t) = \frac{\gamma''(t)\cos t + \gamma'(t)\sin t}{\cos^2 t}
$$
이고, 분자는 $t = \frac{\pi}{2}$에서 $0$이며 그 도함수는 $(\gamma''' + \gamma')\cos t$이므로 분자의 절댓값은 $(S_1 + S_3)(1 - \sin t)$ 이하이다. $\cos^2 t = (1 - \sin t)(1 + \sin t)$이므로 $|\mu'(t)| \le S_1 + S_3$이다. $t \le 0$에서도 같은 계산으로 같은 어림이 나온다. $0 < \eta < \frac{\pi}{2}$이고 $I_\eta = [-\frac{\pi}{2} + \eta, \frac{\pi}{2} - \eta]$이면 $\gamma'(t)e^{ikr\sin t} = \mu(t)\cos t\;e^{ikr\sin t}$를 부분적분하여
$$
\begin{aligned}
&\Bigl|\int_{I_\eta}\gamma'(t)e^{ikr\sin t}\,dt\Bigr| \\
&\ \le \frac{1}{kr}\bigl(\pi S_2 + \pi(S_1 + S_3)\bigr)
\end{aligned}
$$
이다. $\eta \to 0+$으로 보내면 $C_g = \pi(S_1 + S_2 + S_3)$으로 (1)이 성립한다.

**(2).** 구면 위의 적분은 평균의 상수배이므로 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (iii)에 의해 $v_g$는 매끄럽고 적분 안에서 미분할 수 있으며, 평면파가 해이므로 $v_g$도 해이다. $|g| \le B$라 하자. $s \to \infty$일 때 (1)에서
$$
\begin{aligned}
&\int_{\lVert x \rVert = s}|v_g|^2\,d\sigma \\
&\ = \frac{4\pi^2}{k^2}\int_{\mathbb{S}^2}\bigl|e^{iks}g(\omega) \\
&\qquad\quad - e^{-iks}g(-\omega)\bigr|^2\,d\sigma \\
&\quad + O(s^{-1}) \\
&\ = \frac{8\pi^2}{k^2}\int_{\mathbb{S}^2}|g|^2\,d\sigma \\
&\quad - \frac{8\pi^2}{k^2}\operatorname{Re}\bigl(e^{2iks}c\bigr) + O(s^{-1})
\end{aligned}
$$
이다. $c = \int_{\mathbb{S}^2}g(\omega)\overline{g(-\omega)}\,d\sigma$이고, $|g(-\omega)|^2$의 적분은 $|g|^2$의 적분과 같다. [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (1)에 의해 이것을 $0 < s < \rho$에서 적분한 것이 $\int_{B(0, \rho)}|v_g|^2$이다. $\int_1^\rho e^{2iks}\,ds$는 유계이고 $O(s^{-1})$의 적분은 $\ln\rho$의 상수배와 상수의 합 이하이므로 $\rho$로 나누면 $0$으로 간다.

$v_g$가 방사하면 [[helmholtz-representation-formula|헬름홀츠 방정식의 표현 공식]]의 (3)에 의해 $v_g = 0$이고, 앞의 극한에서 $\int_{\mathbb{S}^2}|g|^2\,d\sigma = 0$이므로 $g = 0$이다. 거꾸로는 분명하다.

**(3).** 왼쪽은 $v_g(rd)$이므로 (1)을 $x = rd$로 쓴다.

**(4).** 첫 식은 정의이다. $g = 1$이면 $\gamma = 2\pi$는 상수이므로 첫째 부분적분의 식에서 적분이 없고, $\frac{2\pi}{ikr}(e^{ikr} - e^{-ikr}) = \frac{4\pi\sin(kr)}{kr}$이다.
:::

## 예시와 반례

:::example[한쪽으로 치우친 겹침]
$g(\omega) = \omega_3$이면 $v_g = \frac{1}{ik}\partial_3v_1$이므로 $x = re_3$에서
$$
v_g = \frac{4\pi}{ikr}\Bigl(\cos(kr) - \frac{\sin(kr)}{kr}\Bigr)
$$
입니다. (1)의 주된 항은 $g(\pm e_3) = \pm1$에서 $\frac{2\pi}{ikr}(e^{ikr} + e^{-ikr}) = \frac{4\pi\cos(kr)}{ikr}$이고, 차의 크기는 $\frac{4\pi|\sin(kr)|}{(kr)^2}$으로 정말 $(kr)^{-2}$의 상수배 이하입니다. 이 예에서 오차의 차수는 더 좋아지지 않습니다.
:::

:::example[초점의 밝기]
$g = 1$이면 원점에서 $|v_g| = 4\pi$이고, 거리 $r$에서는 $\frac{4\pi}{kr}$ 이하입니다. 파장의 $10$배 떨어진 곳에서는 $kr = 20\pi$이므로 원점의 $\frac{1}{20\pi} \approx 0.016$배를 넘지 않습니다. 밝은 점의 크기는 첫 영점 $kr = \pi$, 곧 반 파장쯤입니다. 모든 방향의 빛을 모아도 파장보다 훨씬 작은 점을 만들 수는 없습니다.
:::

:::counterexample[초점에서 먼 곳의 식을 쓰기]
(1)의 주된 항은 $r \to 0$에서 $g(\hat{x}) \ne g(-\hat{x})$이면 $\frac{1}{r}$처럼 한없이 커집니다. 그러나 $v_g$는 원점에서도 유한합니다. (1)은 $r$가 작을 때도 참이지만 그때는 오른쪽의 오차가 더 커서 아무것도 알려 주지 않습니다.
:::

:::counterexample[끊어진 무게]
$g$가 $\omega_3 > s_0$($-1 < s_0 < 1$)에서 $1$이고 그 밖에서 $0$이면 가정에 맞지 않습니다. $x = re_3$에서 직접 적분하면
$$
\frac{2\pi}{ikr}\bigl(e^{ikr} - e^{ikrs_0}\bigr)
$$
입니다. (1)의 식에 그대로 넣은 $\frac{2\pi}{ikr}e^{ikr}$과 견주면 같은 크기의 항이 하나 더 있습니다. 가장자리에서 온 이 항이 회절 무늬를 만듭니다.
:::

## 확인 질문

:::check[(3)은 평면파가 점마다 두 구면파의 합에 가깝다는 말인가요?]
아닙니다. 평면파의 절댓값은 어디서나 $1$이고 구면파는 $\frac{1}{r}$로 줄어듭니다. 매끄러운 $g$를 곱해 구면에서 더한 뒤에야 성립하는 말입니다.
:::

:::check[$g$가 짝함수이면 (1)의 주된 항은 어떻게 되나요?]
$g(-\hat{x}) = g(\hat{x})$이므로 $\frac{4\pi\sin(kr)}{kr}g(\hat{x})$입니다. 멀리에서 정상파처럼 보입니다.
:::
