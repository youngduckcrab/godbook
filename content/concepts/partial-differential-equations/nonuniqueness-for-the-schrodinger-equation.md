---
title: 유일성과 자기수반성이 깨지는 예
title_en: Failure of Uniqueness and of Self-Adjointness
aliases: [슈뢰딩거 방정식의 유일하지 않은 해, 티호노프형 해, 자기수반 확장이 없는 작용소, 자기수반 확장이 여럿인 작용소, 벽의 조건, nonuniqueness for the Schroedinger equation, Tychonoff solution, symmetric operator without self-adjoint extension]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "35A02", "47B25"]
level: grad
summary: 슈뢰딩거 방정식의 유일성과 자기수반성이 무엇에 기대는지를 예로 보인다. 제곱적분가능성을 버리면 처음값이 영인데 영이 아닌 해가 있고, 벽의 조건을 정하지 않으면 같은 처음 상태가 서로 다르게 나아가며, 반직선의 운동량은 자기수반으로 만들 수 없다. 시간의 거듭제곱 급수로 푸는 방법이 매끄러운 처음 상태에서도 발산하는 예도 계산한다.
requires: [tychonoff-nonuniqueness-example, termwise-partial-differentiation-of-series, ratio-test-for-series, schrodinger-equation-and-probability-current, free-schrodinger-equation, complex-l2-and-sobolev-spaces, unbounded-self-adjoint-operators, operators-from-semibounded-forms, unitary-group-of-a-self-adjoint-operator, unitary-groups-and-their-generators, dirichlet-wirtinger-inequality, sobolev-functions-on-an-interval, fourier-transform-on-l2-of-rn, gamma-function, hardy-and-coulomb-inequalities]
proof: full
sources:
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "Remark 143(a), p. 84"
    checked: original
    note: "지수함수의 급수가 정의역의 벡터에서 일반적으로 통하지 않는다는 말을 견주었다. (5)의 두 예와 계산은 이 사이트에서 썼다."
  - ref: simon-kato-work-on-quantum-mechanics
    loc: "§7, 정리 7.5, 예 7.6, 식 (7.27), 명제 7.7 (2), Remark 6, pp. 66–68"
    checked: original
    note: "특이점이 세면 본질적인 자기수반성이 깨진다는 판정을 견주었다. 반직선의 역제곱 퍼텐셜의 계수가 ¾ 보다 작으면 본질적으로 자기수반이 아니라는 (7.27)은 퍼텐셜이 0 인 경우를 포함하고, (3)의 (i)처럼 끝점에서 조건을 골라야 하는 경우이다. (1)–(4)의 예와 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$J_\Omega$, $\mathbf{H}^1$, $\mathsf{D}$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고 $n = 1$이다. 작용소의 말은 [[unbounded-self-adjoint-operators|유계가 아닌 자기수반작용소]]의 것이다. $g : \mathbb{R} \to \mathbb{R}$는 $t > 0$이면 $g(t) = \exp(-t^{-2})$, $t \le 0$이면 $g(t) = 0$인 매끄러운 함수이다.

다음이 성립한다.

1. (**처음값이 영이지만 영이 아닌 해**) 급수
   $$
   u(x, t) = \sum_{k=0}^{\infty}(-2i)^k\,\frac{g^{(k)}(t)}{(2k)!}\,x^{2k}
   $$
   은 $\mathbb{R}^2$에서 절대수렴하고, $u$는 $\mathbb{R}^2$에서 매끄러우며 퍼텐셜이 $0$인 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식]]의 해이다. $t \le 0$이면 $u(x, t) = 0$이고, $t > 0$이면 $u(0, t) = g(t) > 0$이며
   $$
   |u(x, t)| \le \exp\Bigl(\frac{16x^2}{t} - \frac{1}{2t^2}\Bigr)
   $$
   이다.
2. (**제곱적분가능한 해가 아니다**) (1)의 $u$에 대하여, 모든 $t \in [0, T]$에서 $u(\cdot, t) \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$이고 $t$에서의 값이 $J_{\mathbb{R}}u(\cdot, t)$인 함수 $[0, T] \to \mathbf{L}^2(\mathbb{R}; \mathbb{C})$가 연속인 $T > 0$은 없다.
3. (**벽의 조건에 따라 다르다**) $\Omega = (0, 1)$이고 $A_{\mathrm{D}}$, $A_{\mathrm{N}}$을 $-\frac{1}{2}\operatorname{lap}$의 [[operators-from-semibounded-forms|디리클레 작용소와 노이만 작용소]]라 하자.
   - (i) 정의역이 $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$이고 $J_\Omega\varphi$를 $J_\Omega(-\frac{1}{2}\varphi'')$으로 보내는 작용소는 대칭이지만 본질적으로 자기수반이 아니다. $A_{\mathrm{D}}$와 $A_{\mathrm{N}}$은 이 작용소의 서로 다른 자기수반인 확장이다.
   - (ii) $x \in \mathbf{L}^2(\Omega; \mathbb{C})$이면 $e^{-itA_{\mathrm{D}}}x$와 $e^{-itA_{\mathrm{N}}}x$는 둘 다 모든 $\varphi \in C_c^\infty(\Omega; \mathbb{C})$에서
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle u(t), J_\Omega\varphi \rangle \\
     &\quad = \Bigl\langle u(t), J_\Omega\Bigl(-\frac{1}{2}\varphi''\Bigr) \Bigr\rangle
     \end{aligned}
     $$
     을 만족하고 $t = 0$에서 $x$이다. $\psi \in C_c^\infty(\Omega; \mathbb{C})$이고 $\int_0^1\psi \ne 0$이면, $e^{-itA_{\mathrm{D}}}J_\Omega\psi \ne e^{-itA_{\mathrm{N}}}J_\Omega\psi$인 $t$가 있다.
4. (**자기수반인 확장이 없다**) $\Omega = (0, \infty)$라 하자. 정의역이 $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$이고 $J_\Omega\varphi$를 $J_\Omega(-i\varphi')$으로 보내는 작용소는 대칭이지만 자기수반인 확장을 갖지 않는다.
5. (**시간의 거듭제곱 급수**) $A_0 = -\frac{1}{2}\mathsf{D}\mathsf{D}$를 정의역이 $\mathbf{H}^2(\mathbb{R}; \mathbb{C})$인 자기수반작용소라 하고, 급수 $\sum_{m=0}^{\infty}\frac{(-it)^m}{m!}A_0^mu_0$을 본다.
   - (i) $u_0 = J_{\mathbb{R}}(e^{-\pi x^2})$이면 급수는 $|t| < \frac{1}{2\pi}$에서 $e^{-itA_0}u_0$으로 수렴하고, $|t| > \frac{1}{2\pi}$에서는 항의 노름이 한없이 커져 발산한다.
   - (ii) $u_0 = J_{\mathbb{R}}\Bigl(\dfrac{2}{1 + 4\pi^2x^2}\Bigr)$이면 모든 $m$에서 $A_0^mu_0$이 정해지지만, $0$이 아닌 모든 $t$에서 항의 노름이 한없이 커져 발산한다.
:::

:::english
$J_\Omega$, $\mathbf{H}^1$, $\mathsf{D}$ are as in the entry on complex-valued spaces, and $n = 1$. The terms for operators are those of the entry on unbounded self-adjoint operators. $g : \mathbb{R} \to \mathbb{R}$ is the smooth function with $g(t) = \exp(-t^{-2})$ for $t > 0$ and $g(t) = 0$ for $t \le 0$.

The following hold.

1. (**A nonzero solution with zero initial value**) The series
   $$
   u(x, t) = \sum_{k=0}^{\infty}(-2i)^k\,\frac{g^{(k)}(t)}{(2k)!}\,x^{2k}
   $$
   converges absolutely on $\mathbb{R}^2$; $u$ is smooth on $\mathbb{R}^2$ and a solution of the Schrödinger equation with potential $0$. For $t \le 0$ we have $u(x, t) = 0$; for $t > 0$ we have $u(0, t) = g(t) > 0$ and
   $$
   |u(x, t)| \le \exp\Bigl(\frac{16x^2}{t} - \frac{1}{2t^2}\Bigr) .
   $$
2. (**It is not a square-integrable solution**) For the $u$ of (1) there is no $T > 0$ such that $u(\cdot, t) \in \mathcal{R}^2(\mathbb{R}; \mathbb{C})$ for all $t \in [0, T]$ and the function $[0, T] \to \mathbf{L}^2(\mathbb{R}; \mathbb{C})$ with value $J_{\mathbb{R}}u(\cdot, t)$ at $t$ is continuous.
3. (**It depends on the condition at the wall**) Let $\Omega = (0, 1)$ and let $A_{\mathrm{D}}$, $A_{\mathrm{N}}$ be the Dirichlet and the Neumann operator of $-\frac{1}{2}\operatorname{lap}$.
   - (i) The operator with domain $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$ sending $J_\Omega\varphi$ to $J_\Omega(-\frac{1}{2}\varphi'')$ is symmetric but not essentially self-adjoint. $A_{\mathrm{D}}$ and $A_{\mathrm{N}}$ are two different self-adjoint extensions of it.
   - (ii) If $x \in \mathbf{L}^2(\Omega; \mathbb{C})$, then both $e^{-itA_{\mathrm{D}}}x$ and $e^{-itA_{\mathrm{N}}}x$ satisfy
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle u(t), J_\Omega\varphi \rangle \\
     &\quad = \Bigl\langle u(t), J_\Omega\Bigl(-\frac{1}{2}\varphi''\Bigr) \Bigr\rangle
     \end{aligned}
     $$
     for all $\varphi \in C_c^\infty(\Omega; \mathbb{C})$ and equal $x$ at $t = 0$. If $\psi \in C_c^\infty(\Omega; \mathbb{C})$ and $\int_0^1\psi \ne 0$, there is a $t$ with $e^{-itA_{\mathrm{D}}}J_\Omega\psi \ne e^{-itA_{\mathrm{N}}}J_\Omega\psi$.
4. (**No self-adjoint extension**) Let $\Omega = (0, \infty)$. The operator with domain $\{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega; \mathbb{C})\}$ sending $J_\Omega\varphi$ to $J_\Omega(-i\varphi')$ is symmetric but has no self-adjoint extension.
5. (**Power series in time**) Let $A_0 = -\frac{1}{2}\mathsf{D}\mathsf{D}$ be the self-adjoint operator with domain $\mathbf{H}^2(\mathbb{R}; \mathbb{C})$, and consider the series $\sum_{m=0}^{\infty}\frac{(-it)^m}{m!}A_0^mu_0$.
   - (i) If $u_0 = J_{\mathbb{R}}(e^{-\pi x^2})$, the series converges to $e^{-itA_0}u_0$ for $|t| < \frac{1}{2\pi}$, and for $|t| > \frac{1}{2\pi}$ the norms of its terms grow without bound and it diverges.
   - (ii) If $u_0 = J_{\mathbb{R}}\Bigl(\dfrac{2}{1 + 4\pi^2x^2}\Bigr)$, then $A_0^mu_0$ is defined for all $m$, but for every $t \ne 0$ the norms of the terms grow without bound and the series diverges.
:::

## 직관

앞의 항목들은 자기수반작용소에서 모든 것이 잘 된다고 말합니다. 이 항목은 가정을 하나씩 버리면 무엇이 깨지는지를 봅니다.

(1)의 해는 처음에 아무것도 없던 곳에 무한히 먼 곳에서 파동이 밀려 들어온 것입니다. 식으로는 완전한 해이지만, 멀리에서 엄청나게 크므로 확률로 읽을 수 없습니다. 제곱적분가능한 상태만 생각하면 이런 해는 저절로 빠집니다.

(3)은 상자의 벽이 무엇을 하는지 말해 주지 않은 문제입니다. 벽에서 멀리 떨어진 상태만 시험하는 방정식은 벽에 닿은 파동이 어떤 위상으로 튀는지 모릅니다. 디리클레 벽과 노이만 벽은 다른 위상으로 튀기므로 답이 갈라집니다. 벽의 조건을 하나 고르는 것이 자기수반인 확장을 하나 고르는 것입니다.

(4)에서는 고를 수 있는 조건조차 없습니다. $-i\mathsf{D}$가 만드는 움직임은 파동을 한쪽으로 그대로 옮기는 것입니다. 반직선에서 오른쪽으로 옮기면 끝점에서 아무것도 들어오지 않고, 왼쪽으로 옮기면 끝점에서 파동이 사라집니다. 양쪽 시간으로 확률을 지킬 길이 없습니다. 구간에서는 한쪽 끝에서 나간 것을 다른 쪽 끝으로 들여보낼 수 있으므로 자기수반인 확장이 있습니다.

퍼텐셜이 $-x^4$처럼 아래로 빠르게 떨어지면 고전 입자는 유한한 시간에 무한히 먼 곳에 이릅니다. 그 뒤의 운동은 방정식만으로 정해지지 않으므로, 파동에서도 무한히 먼 곳의 조건이 필요할 것이라고 짐작할 수 있습니다. 이것은 동기일 뿐 여기서 증명하지 않습니다.

## 증명

:::idea
(1)은 열방정식의 티호노프의 예에서 $t$의 미분마다 $-2i$를 곱한 것이다. (2)는 $\mathbf{L}^2$의 약한 해의 유일성과 어긋난다. (3)은 상수함수와의 내적을, (4)는 $e^{-x}$와의 내적을 본다.
:::

:::hint
$e^{-itA_{\mathrm{N}}}$은 상수함수를 그대로 두지만, $\langle e^{-itA_{\mathrm{D}}}x, 1 \rangle$의 시간 평균은 $0$으로 간다.
:::

:::hint
(4)에서 자기수반인 확장의 정의역에 드는 $u$는 $\langle -i\mathsf{D}u, u \rangle$가 실수여야 하므로 $0$에서의 값이 $0$이다.
:::

:::proof
**(1).** [[tychonoff-nonuniqueness-example|티호노프의 유일하지 않은 해]]의 (1)에 의해 $t > 0$에서 $|g^{(l)}(t)| \le l!\,(8/t)^le^{-1/(2t^2)}$이다. $s = 1/t$로 두면 $s^le^{-s^2/2} \le (l/e)^{l/2} \le (l!)^{1/2}$이므로 모든 실수 $t$에서 $|g^{(l)}(t)| \le 8^l(l!)^{3/2}$이다($l = 0$이면 $|g| \le 1$이다). 급수의 $k$번째 항을 $f_k$라 하면, $f_k$를 $x$로 $j$번, $t$로 $r$번 편미분한 것은 $2k < j$이면 $0$이고, $2k \ge j$, $|x| \le R$, $R \ge 1$이면 절댓값이
$$
M_k = 2^k\,\frac{8^{k+r}((k + r)!)^{3/2}R^{2k}}{(2k - j)!}
$$
이하이다. $M_{k+1}/M_k$는 $k$가 커질 때 $0$으로 가므로 [[ratio-test-for-series|비 판정법]]의 (2)에 의해 $\sum M_k$는 수렴한다. 실수부와 허수부에 [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]을 쓰면 $u$는 매끄럽고 항별로 편미분할 수 있다. 따라서
$$
\begin{aligned}
&-\frac{1}{2}\partial_x\partial_xu \\
&\quad = -\frac{1}{2}\sum_{k=1}^{\infty}(-2i)^k\frac{g^{(k)}(t)}{(2k - 2)!}x^{2k-2} \\
&\quad = i\sum_{k=0}^{\infty}(-2i)^k\frac{g^{(k+1)}(t)}{(2k)!}x^{2k} = i\partial_tu
\end{aligned}
$$
이다. $(k!)^2 \le (2k)!$이므로 $t > 0$에서
$$
\begin{aligned}
&|u(x, t)| \\
&\quad \le e^{-1/(2t^2)}\sum_{k=0}^{\infty}\frac{k!}{(2k)!}\Bigl(\frac{16x^2}{t}\Bigr)^k \\
&\quad \le \exp\Bigl(\frac{16x^2}{t} - \frac{1}{2t^2}\Bigr)
\end{aligned}
$$
이다. $t \le 0$이면 모든 항이 $0$이고, $x = 0$이면 $k = 0$인 항만 남는다.

**(2).** 그런 $T$가 있다고 하자. $\varphi \in C_c^\infty(\mathbb{R}; \mathbb{C})$이면 $u\overline{\varphi}$와 그 편도함수는 $\varphi$가 $0$이 아닌 유계인 구간에서만 $0$이 아니므로, 적분 기호 안에서 미분하고 두 번 부분적분하여
$$
\begin{aligned}
&i\frac{d}{dt}\langle Ju(\cdot, t), J\varphi \rangle \\
&\quad = -\frac{1}{2}\langle Ju(\cdot, t), J\varphi'' \rangle
\end{aligned}
$$
을 얻는다. [[free-schrodinger-equation|자유 슈뢰딩거 방정식]]의 (3)에 의해 $Ju(\cdot, t)$는 $0$에서 출발한 해이므로 $0$이다. $u(\cdot, T)$는 연속이므로 영함수이고, $u(0, T) = g(T) > 0$에 어긋난다.

**(3).** (i) 두 작용소가 확장이라는 것은 아래로 유계인 형식의 (5)의 (i)이고, 자기수반작용소의 제한이므로 대칭이다. $\varphi \in C_c^\infty(\Omega; \mathbb{C})$의 실수부와 허수부에 [[dirichlet-wirtinger-inequality|비르팅거 부등식]]의 (1)을 쓰면 $\lVert \mathsf{D}J_\Omega\varphi \rVert^2 \ge \pi^2\lVert J_\Omega\varphi \rVert^2$이고, 이 부등식은 $\mathbf{H}^1_0(\Omega; \mathbb{C})$에서도 성립한다. 따라서 $A_{\mathrm{D}} \ge \frac{\pi^2}{2}$이다. 상수함수 $1$은 $\mathbf{H}^1(\Omega; \mathbb{C})$에 들고 모든 $v$에서 $\langle \mathsf{D}v, \mathsf{D}1 \rangle = 0$이므로 $A_{\mathrm{N}}1 = 0$이다. 그러므로 $A_{\mathrm{D}} \ne A_{\mathrm{N}}$이고, 유계가 아닌 자기수반작용소의 (3)의 (iv)에 의해 처음 작용소는 본질적으로 자기수반이 아니다.

(ii) 첫 문장은 [[unitary-group-of-a-self-adjoint-operator|자기수반작용소의 유니터리 군]]의 (5)의 (i)을 $v = J_\Omega\varphi$에 쓴 것이다. 모든 $t$에서 $e^{-itA_{\mathrm{D}}}J_\Omega\psi = e^{-itA_{\mathrm{N}}}J_\Omega\psi$라 하자. 같은 항목의 (6)에 의해 $e^{itA_{\mathrm{N}}}1 = 1$이므로
$$
\begin{aligned}
&\langle e^{-itA_{\mathrm{D}}}J_\Omega\psi, 1 \rangle \\
&\quad = \langle J_\Omega\psi, e^{itA_{\mathrm{N}}}1 \rangle = \int_0^1\psi
\end{aligned}
$$
이다. $A_{\mathrm{D}} \ge \frac{\pi^2}{2}$이므로 유계가 아닌 자기수반작용소의 (5)의 (vi)에 의해 $0$은 $A_{\mathrm{D}}$의 분해집합에 들고, $J_\Omega\psi = A_{\mathrm{D}}y$인 $y \in D(A_{\mathrm{D}})$가 있다. [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (1)의 (iii)에 의해 $ie^{-isA_{\mathrm{D}}}y$의 도함수는 $e^{-isA_{\mathrm{D}}}A_{\mathrm{D}}y$이므로, 모든 $a > 0$에서
$$
\begin{aligned}
a\Bigl|\int_0^1\psi\Bigr| &= \Bigl|\int_0^a\langle e^{-isA_{\mathrm{D}}}A_{\mathrm{D}}y, 1 \rangle\,ds\Bigr| \\
&= |\langle e^{-iaA_{\mathrm{D}}}y - y, 1 \rangle| \le 2\lVert y \rVert
\end{aligned}
$$
이다. $\int_0^1\psi \ne 0$이면 $a$가 클 때 거짓이다.

**(4).** 부분적분에 의해 대칭이다. $B$가 자기수반인 확장이라 하고 $u \in D(B)$라 하자. 모든 $\varphi \in C_c^\infty(\Omega; \mathbb{C})$에서 $\langle Bu, J_\Omega\varphi \rangle = \langle u, J_\Omega(-i\varphi') \rangle = i\langle u, J_\Omega\varphi' \rangle$이므로 복소수값 공간 항목의 (6)의 (i)에 의해 $\mathsf{D}u$가 있고 $Bu = -i\mathsf{D}u$이다. 곧 $u \in \mathbf{H}^1(\Omega; \mathbb{C})$이다.

*끝점의 식.* $u, v \in \mathbf{H}^1(\Omega; \mathbb{C})$라 하자. 자연수 $m$마다 $(0, m)$으로 제한하여 [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (2)를 실수부와 허수부에 쓰면 $u$와 $v$는 $[0, \infty)$의 연속함수 $f$, $h$로 주어진다. 그러면
$$
\begin{aligned}
&\langle \mathsf{D}u, v \rangle + \langle u, \mathsf{D}v \rangle \\
&\quad = -f(0)\overline{h(0)}
\end{aligned}
\quad (\ast)
$$
이다. 실제로 $[0, \frac{1}{2}]$에서 $1$이고 $[1, \infty)$에서 $0$인 매끄러운 $\chi : [0, \infty) \to [0, 1]$을 잡고 $\chi_m(x) = \chi(x/m)$이라 하자. $\mathsf{M}_{\chi_m}u$의 연속함수는 $m$에서 $0$이므로, 그 항목의 (4)를 $(0, m)$에서 쓰면 $u$ 대신 $\mathsf{M}_{\chi_m}u$를 넣은 $(\ast)$가 성립한다. $\mathsf{D}\mathsf{M}_{\chi_m}u = \mathsf{M}_{\chi_m}\mathsf{D}u + \mathsf{M}_{\chi_m'}u$이고 $|\chi_m'| \le \frac{1}{m}\max|\chi'|$이므로, 복소수값 공간 항목의 (7)의 (v)에 의해 $m$을 키우면 $(\ast)$를 얻는다.

$u \in D(B)$이면 $\langle Bu, u \rangle = \langle u, Bu \rangle$이므로 $-i\bigl(\langle \mathsf{D}u, u \rangle + \langle u, \mathsf{D}u \rangle\bigr) = 0$이고, $(\ast)$에 의해 $f(0) = 0$이다. $v$를 $e^{-x}$가 주는 원소라 하면 $\mathsf{D}v = -v$이므로 $(\ast)$에 의해 $\langle \mathsf{D}u, v \rangle = \langle u, v \rangle$이다. 따라서
$$
\begin{aligned}
\langle (B + i)u, v \rangle &= -i\langle \mathsf{D}u, v \rangle + i\langle u, v \rangle \\
&= 0
\end{aligned}
$$
이다. 곧 $\operatorname{Ran}(B + i)$는 $0$이 아닌 $v$와 직교하므로 $H$가 아니다. 유계가 아닌 자기수반작용소의 (3)의 (i)에 어긋난다.

**(5).** [[fourier-transform-on-l2-of-rn|𝐋² 의 푸리에 변환]]의 (3)에 의해 $\mathbf{F}(A_0^mu_0) = (2\pi^2\xi^2)^m\mathbf{F}u_0$이다. 항의 노름을 $r_m = \frac{|t|^m}{m!}\lVert A_0^mu_0 \rVert$라 하자.

(i) $\mathbf{F}u_0$은 $e^{-\pi\xi^2}$이 준다. $s = 2\pi\xi^2$으로 바꾸면
$$
\begin{aligned}
\lVert A_0^mu_0 \rVert^2 &= \int_{\mathbb{R}}(2\pi^2\xi^2)^{2m}e^{-2\pi\xi^2}d\xi \\
&= \frac{\pi^{2m}}{\sqrt{2\pi}}\,\Gamma\Bigl(2m + \frac{1}{2}\Bigr)
\end{aligned}
$$
이므로 [[gamma-function|감마함수]]의 함수방정식에 의해
$$
\frac{r_{m+1}}{r_m} = \frac{\pi|t|\sqrt{(2m + \frac{1}{2})(2m + \frac{3}{2})}}{m + 1}
$$
이고 이 값은 $2\pi|t|$로 간다. $|t| > \frac{1}{2\pi}$이면 $r_m$이 한없이 커진다. $0 < t_1 < \frac{1}{2\pi}$이면 급수는 $|t| \le t_1$에서 고르게 수렴한다. 부분합을 $s_k(t)$, 합을 $w(t)$라 하면 $v \in D(A_0)$에서 $i\frac{d}{dt}\langle s_k(t), v \rangle = \langle s_{k-1}(t), A_0v \rangle$이므로, 적분하고 $k$를 키운 뒤 다시 미분하면 $i\frac{d}{dt}\langle w(t), v \rangle = \langle w(t), A_0v \rangle$이다. 유니터리 군 항목의 (5)의 (i)에 의해 $w(t) = e^{-itA_0}u_0$이다.

(ii) $\int_{\mathbb{R}}e^{-|\xi|}e^{2\pi ix\xi}d\xi = \frac{2}{1 + 4\pi^2x^2}$이므로 푸리에 변환 항목의 (2)의 (iii)에 의해 $\mathbf{F}u_0$은 $e^{-|\xi|}$이 준다. 모든 $m$에서 $\xi^{2m}e^{-|\xi|}$이 제곱적분가능하므로 $A_0^mu_0$이 정해지고
$$
\begin{aligned}
\lVert A_0^mu_0 \rVert^2 &= 2(2\pi^2)^{2m}\int_0^\infty\xi^{4m}e^{-2\xi}d\xi \\
&= \Bigl(\frac{\pi^4}{4}\Bigr)^m(4m)!
\end{aligned}
$$
이다. $(4m)! \ge (m!)^4$이므로 $r_m \ge \bigl(\frac{\pi^2|t|}{2}\bigr)^mm!$이고, $t \ne 0$이면 한없이 커진다.
:::

## 예시와 반례

:::example[운동량은 어디에서 정해지는가]
작용소 $-i\mathsf{D}$를 $C_c^\infty$에서 출발시키면 공간에 따라 결과가 셋으로 갈립니다.

| 공간 | 자기수반인 확장 |
|---|---|
| $(-\infty, \infty)$ | 하나뿐이다 |
| $(0, 1)$ | 여럿이다. $f(1) = e^{i\theta}f(0)$인 조건마다 하나씩 있다 |
| $(0, \infty)$ | 없다 |

구간에서는 오른쪽 끝으로 나간 파동을 위상 $e^{i\theta}$를 곱해 왼쪽 끝으로 들여보냅니다. 벽에 갇힌 입자의 운동량을 하나의 자기수반작용소로 적으려면 이런 이어 붙이기를 골라야 하고, 벽이 파동을 튕기는 실제의 상자와는 맞지 않습니다. 상자에서 뜻이 분명한 것은 운동에너지 $-\frac{1}{2}\mathsf{D}\mathsf{D}$에 벽의 조건을 붙인 작용소입니다.
:::

:::example[가우스 함수에서 급수를 자를 때]
(5)의 (i)에서 $t = 0.1$이면 이웃한 항의 비가 $2\pi t \approx 0.63$으로 가므로 급수가 수렴합니다. $t = 1$이면 비가 $6.3$쯤이 되어 항이 급히 커집니다. 해 $e^{-itA_0}u_0$은 모든 $t$에서 노름이 일정한데도 그렇습니다. 시간을 짧게 나누어도 (ii)의 처음 상태에서는 한 걸음도 수렴하지 않습니다. 그러므로 유계가 아닌 작용소의 지수함수를 계산할 때 시간의 거듭제곱 급수를 쓰지 않습니다.
:::

:::counterexample[에너지가 아래로 유계가 아닐 때]
$\mathbb{R}^3$에서 $c > \frac{1}{8}$이면 $-\frac{1}{2}\operatorname{lap} - \frac{c}{\lVert x \rVert^2}$의 에너지는 [[hardy-and-coulomb-inequalities|하디 부등식]]의 (5)에 의해 아래로 유계가 아닙니다. 아래로 유계인 형식으로 작용소를 정하는 방법은 여기서 막힙니다. 에너지가 아래로 유계가 아니라는 것만으로 자기수반인 확장이 없다고 말할 수는 없습니다. 고른 힘을 받는 입자는 에너지가 아래로 유계가 아니지만 유니터리 군을 갖습니다.
:::

## 확인 질문

:::check[퍼텐셜이 $0$인 방정식의 두 번 연속미분가능한 해 가운데 $t = 0$에서 $e^{-\pi x^2}$인 것은 몇 개인가?]
한없이 많습니다. (1)의 $u$를 쓰고, $w$를 그 처음값의 매끄러운 해(푸리에 변환으로 얻는 해)라 하면 복소수 $c$마다 $w + cu$도 해이고 $t = 0$에서 값이 같습니다. $t > 0$, $x = 0$에서 값이 $w(0, t) + cg(t)$이므로 $c$가 다르면 다른 해입니다. 이 가운데 $\mathbf{L}^2$의 연속인 해는 $c = 0$인 것뿐입니다.
:::

:::check[$(-\infty, 0)$에서 (4)와 같이 정한 작용소 $-i\mathsf{D}$는 자기수반인 확장을 갖는가?]
갖지 않습니다. $x$를 $-x$로 바꾸면 $(0, \infty)$의 $i\mathsf{D}$가 되고, $B$가 그 자기수반인 확장이면 $-B$가 $-i\mathsf{D}$의 자기수반인 확장이 되어 (4)에 어긋납니다.
:::
