---
title: 스토크스 문제의 약한 해
title_en: Weak Solutions of the Stokes Problem
aliases: [정상 스토크스 문제, 스토크스 문제의 존재와 유일성, Stokes problem, weak formulation of the Stokes equations]
kind: theorem
field: partial-differential-equations
msc: ["35Q35", "76D07", "35D30"]
level: grad
summary: "힘을 받는 느린 정상 흐름이 벽에서 멈추는 문제를 약한 꼴로 풀어, 속도가 하나뿐이라는 것과 그 크기의 어림, 에너지의 최솟값으로 알아보는 방법을 증명한다. 압력을 되찾고, 경계의 속도가 영이 아닌 문제와 고전적인 해와의 관계도 다룬다."
requires:
  - solenoidal-spaces
  - divergence-and-the-inf-sup-condition
  - square-integrable-functions-on-an-open-set
  - weak-solution-of-the-dirichlet-problem
  - riesz-representation-in-hilbert-space
  - poincare-friedrichs-inequality
  - pressure-from-a-vanishing-functional
  - characterization-of-solenoidal-spaces
  - vanishing-boundary-values-criterion
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "9.1절의 문제 (S)와 정리 9.1 (p.67)"
    checked: original
    note: "출처는 속도와 압력을 함께 미지수로 둔 추상적인 안장점 문제 (S)와 그 존재 정리를 적는다. 이 항목의 (3)은 그 문제를 스토크스 방정식에서 푼 것에 해당한다. 이 항목은 발산이 없는 공간에서 속도를 먼저 구하고 압력을 나중에 찾으며, 증명은 이 사이트에서 썼다."
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 느린 정상 흐름의 선형 방정식 (pp.50–51)"
    checked: original
    note: "출처는 레이놀즈 수가 작을 때 비선형항을 버린 정상 방정식을 적는다. 이 항목은 그 방정식의 경계값 문제를 약한 꼴로 푼다."
  - ref: apel-kempf-linke-merdon-crouzeix-raviart
    loc: "2.3절, 식 (3)–(5) (p.6)"
    checked: original
    note: "출처는 단순연결인 다면체 영역에서 경계값이 0 인 스토크스 문제를 속도와 압력의 약한 꼴 (4)로 적고, 발산이 0 인 공간에서 속도만 찾는 꼴 (5)와 inf-sup 조건을 다른 책을 가리키며 증명 없이 적는다. 이 항목이 속도를 먼저 구하는 문제가 (5)와 같은 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$, $\langle \mathsf{D}u, \mathsf{D}v \rangle$, $\lambda_k$, $e_k$, $c_k$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, (P)에서는 $\Omega = Q$이다. $f \in \mathbf{L}^2(\Omega)^n$이고 $F = (F_{ij})$는 $F_{ij} \in \mathbf{L}^2(\Omega)$인 $n \times n$ 배열이다. $v \in \mathbf{H}^1(\Omega)^n$에 대하여
$$
\begin{gathered}
\langle F, \mathsf{D}v \rangle = \sum_{i,j=1}^{n}\langle F_{ij}, \mathsf{D}_jv_i \rangle, \\
\ell(v) = \langle f, v \rangle - \langle F, \mathsf{D}v \rangle
\end{gathered}
$$
로 두고 $\lVert F \rVert^2 = \sum_{i,j}\lVert F_{ij} \rVert^2$으로 쓴다. 힘이 $f_i + \sum_j\partial_jF_{ij}$인 문제를 적은 것이다.

**약한 해.** 모든 $v \in V$에서
$$
\nu\langle \mathsf{D}u, \mathsf{D}v \rangle = \ell(v)
$$
인 $u \in V$를 힘이 $\ell$인 **스토크스 문제의 약한 해**(weak solution of the Stokes problem)라 한다. 다음이 성립한다.

1. (존재와 유일성) 약한 해 $u$가 정확히 하나 있고
   $$
   \nu\lVert \mathsf{D}u \rVert \le \lambda_1^{-1/2}\lVert f \rVert + \lVert F \rVert
   $$
   이다. $u$는 $(f, F)$에 대하여 선형이다.
2. (에너지와 계수) $v \in V$에서 $E(v) = \frac{\nu}{2}\lVert \mathsf{D}v \rVert^2 - \ell(v)$로 두면 $E(v) = E(u) + \frac{\nu}{2}\lVert \mathsf{D}(v - u) \rVert^2$이다. 따라서 $u$는 $E$가 가장 작은 하나뿐인 $V$의 원소이다. 또 모든 $k$에서
   $$
   c_k(u) = \frac{\ell(e_k)}{\nu\lambda_k}
   $$
   이다.
3. (압력) (D)에서 $\Omega$가 [[divergence-and-the-inf-sup-condition|사슬 영역]]이고 $C$가 그 항목의 (1)의 상수이며, 어떤 $j$와 실수 $a$, $d$에서 $\Omega \subseteq \{x : a < x_j < a + d\}$라 하자. 모든 $v \in \mathbf{H}^1_0(\Omega)^n$에서
   $$
   \begin{aligned}
   &\nu\langle \mathsf{D}u, \mathsf{D}v \rangle - \langle p, \operatorname{div} v \rangle \\
   &\quad = \ell(v)
   \end{aligned}
   $$
   인 $p \in \mathbf{L}^2_0(\Omega)$가 정확히 하나 있고
   $$
   \lVert p \rVert \le 2C\Bigl(\frac{d}{\pi}\lVert f \rVert + \lVert F \rVert\Bigr)
   $$
   이다. 이 $p$를 그 문제의 **압력**이라 한다. 거꾸로 $u \in \mathbf{H}^1_0(\Omega)^n$의 발산이 $0$이고 어떤 $p \in \mathbf{L}^2_0(\Omega)$가 이 등식을 만족하면 $u$는 약한 해이다.
4. (경계에서 주어진 속도) (D)에서 $g \in \mathbf{H}^1(\Omega)^n$이라 하자.
   - (i) $\operatorname{div} g = 0$이면, $u - g \in V$이고 모든 $v \in V$에서 $\nu\langle \mathsf{D}u, \mathsf{D}v \rangle = \ell(v)$인 $u \in \mathbf{H}^1(\Omega)^n$이 정확히 하나 있다.
   - (ii) $\Omega$가 사슬 영역이고 $\langle \operatorname{div} g, J_\Omega1 \rangle = 0$이면, $u - g \in \mathbf{H}^1_0(\Omega)^n$, $\operatorname{div} u = 0$이고 모든 $v \in V$에서 같은 등식을 만족하는 $u \in \mathbf{H}^1(\Omega)^n$이 정확히 하나 있다.
5. (고전적인 해) (D)에서 $\Omega$가 사슬 영역이라 하자. $u : \overline{\Omega} \to \mathbb{R}^n$은 연속이고 $\partial\Omega$에서 $0$이며 $\Omega$에서 두 번 연속미분가능하고, 모든 $\partial_ju_i$는 $\mathcal{R}^2(\Omega)$의 원소라 하자. $p : \Omega \to \mathbb{R}$는 연속미분가능하고, $f : \Omega \to \mathbb{R}^n$의 성분은 연속이고 $\mathcal{R}^2(\Omega)$의 원소라 하자. $\Omega$에서
   $$
   \begin{gathered}
   -\nu\operatorname{lap} u + \operatorname{grad} p = f, \\
   \operatorname{div} u = 0
   \end{gathered}
   $$
   이면 $J_\Omega u$는 힘이 $\langle J_\Omega f, v \rangle$인 문제의 약한 해이다. $p \in \mathcal{R}^2(\Omega)$이고 $\int_\Omega p = 0$이면 $J_\Omega p$는 (3)의 압력이다.

$\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다.
:::

:::english
Let $n \ge 2$ and $\nu > 0$. The frames (D) and (P), $(\mathcal{V}, V, H)$, $\langle \mathsf{D}u, \mathsf{D}v \rangle$, $\lambda_k$, $e_k$ and $c_k$ are those of the item on the spaces $H$ and $V$. Let $f \in \mathbf{L}^2(\Omega)^n$, let $F = (F_{ij})$ have entries in $\mathbf{L}^2(\Omega)$, and put $\ell(v) = \langle f, v \rangle - \langle F, \mathsf{D}v \rangle$ with $\langle F, \mathsf{D}v \rangle = \sum_{i,j}\langle F_{ij}, \mathsf{D}_jv_i \rangle$. A weak solution of the Stokes problem with force $\ell$ is $u \in V$ with $\nu\langle \mathsf{D}u, \mathsf{D}v \rangle = \ell(v)$ for all $v \in V$.

1. (Existence and uniqueness) There is exactly one weak solution $u$; $\nu\lVert \mathsf{D}u \rVert \le \lambda_1^{-1/2}\lVert f \rVert + \lVert F \rVert$, and $u$ depends linearly on $(f, F)$.
2. (Energy and coefficients) With $E(v) = \frac{\nu}{2}\lVert \mathsf{D}v \rVert^2 - \ell(v)$ we have $E(v) = E(u) + \frac{\nu}{2}\lVert \mathsf{D}(v - u) \rVert^2$ on $V$, so $u$ is the only minimiser of $E$. Moreover $c_k(u) = \ell(e_k)/(\nu\lambda_k)$.
3. (Pressure) In (D) let $\Omega$ be a chain domain with constant $C$ and let $\Omega \subseteq \{a < x_j < a + d\}$ for some $j$. There is exactly one $p \in \mathbf{L}^2_0(\Omega)$ with $\nu\langle \mathsf{D}u, \mathsf{D}v \rangle - \langle p, \operatorname{div} v \rangle = \ell(v)$ for all $v \in \mathbf{H}^1_0(\Omega)^n$, and $\lVert p \rVert \le 2C(\frac{d}{\pi}\lVert f \rVert + \lVert F \rVert)$. Conversely, if $u \in \mathbf{H}^1_0(\Omega)^n$ has divergence zero and some $p \in \mathbf{L}^2_0(\Omega)$ satisfies this identity, then $u$ is the weak solution.
4. (Prescribed boundary velocity) In (D) let $g \in \mathbf{H}^1(\Omega)^n$. (i) If $\operatorname{div} g = 0$, there is exactly one $u \in \mathbf{H}^1(\Omega)^n$ with $u - g \in V$ and $\nu\langle \mathsf{D}u, \mathsf{D}v \rangle = \ell(v)$ on $V$. (ii) If $\Omega$ is a chain domain and $\langle \operatorname{div} g, J_\Omega1 \rangle = 0$, there is exactly one such $u$ with $u - g \in \mathbf{H}^1_0(\Omega)^n$ and $\operatorname{div} u = 0$.
5. (Classical solutions) In (D) let $\Omega$ be a chain domain. Let $u$ be continuous on $\overline{\Omega}$, zero on $\partial\Omega$ and twice continuously differentiable in $\Omega$ with $\partial_ju_i \in \mathcal{R}^2(\Omega)$, let $p$ be continuously differentiable in $\Omega$, and let $f$ be continuous with components in $\mathcal{R}^2(\Omega)$. If $-\nu\operatorname{lap} u + \operatorname{grad} p = f$ and $\operatorname{div} u = 0$ in $\Omega$, then $J_\Omega u$ is the weak solution with force $\langle J_\Omega f, v \rangle$. If also $p \in \mathcal{R}^2(\Omega)$ and $\int_\Omega p = 0$, then $J_\Omega p$ is the pressure of (3).
:::

## 직관

느린 정상 흐름의 방정식은 $-\nu\operatorname{lap} u + \operatorname{grad} p = f$와 $\operatorname{div} u = 0$입니다. 성분마다 보면 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]에서 다룬 푸아송 방정식처럼 생겼지만, 압력이 성분들을 묶고 있어서 따로따로 풀 수 없습니다.

묶인 것을 푸는 방법은 시험장을 고르는 것입니다. 발산이 없는 $v$를 곱해 적분하면 압력의 항이 사라집니다. 남은 식은 공간 $V$의 내적 하나로 적히고, 리스 표현 정리가 바로 답을 줍니다. 비선형항이 없어서 존재와 유일성이 한꺼번에 나옵니다.

에너지로 보면 $u$는 점성으로 잃는 몫에서 힘이 하는 일을 뺀 양을 가장 작게 하는 흐름입니다. 다만 견주는 상대는 발산이 없는 흐름뿐입니다. 압력은 그 제약을 지키게 하는 힘이고, 라그랑주 승수의 구실을 합니다. (3)은 속도를 구한 다음 승수를 되찾는 것입니다.

여기서 되찾은 압력은 제곱적분가능한 것까지만 압니다. 벽 바로 곁에서 압력이 얼마나 좋은 함수인지는 이 항목에서 말하지 않습니다.

## 증명

:::idea
$\ell$이 $V$의 유계 범함수라는 것을 확인하고 리스 표현 정리를 쓴다. 압력은 $\nu\langle \mathsf{D}u, \mathsf{D}v \rangle - \ell(v)$가 발산이 없는 시험함수에서 사라진다는 것에서 얻는다. 경계값은 미지수에서 빼어 $F$로 옮긴다.
:::

:::hint
$\nu\langle \mathsf{D}u, \mathsf{D}v \rangle - \ell(v)$를 모든 $v \in \mathbf{H}^1_0(\Omega)^n$의 범함수로 보고, 앞 단원의 어떤 정리의 가정을 만족하는지 찾아보세요.
:::

:::proof
**1과 2의 증명.** $v \in V$이면 $\lVert v \rVert \le \lambda_1^{-1/2}\lVert \mathsf{D}v \rVert$이므로 코시–슈바르츠 부등식에서
$$
|\ell(v)| \le \bigl(\lambda_1^{-1/2}\lVert f \rVert + \lVert F \rVert\bigr)\lVert \mathsf{D}v \rVert
$$
이다. $V$는 $\langle \mathsf{D}u, \mathsf{D}v \rangle$로 힐베르트 공간이므로 [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (2)를 $\nu^{-1}\ell$에 쓰면 $u$가 정확히 하나 있고 노름의 어림도 나온다. 유일성에서 선형이라는 것이 따른다. $w = v - u$로 두면
$$
\begin{aligned}
&E(u + w) - E(u) \\
&\quad = \nu\langle \mathsf{D}u, \mathsf{D}w \rangle - \ell(w) \\
&\qquad + \tfrac{\nu}{2}\lVert \mathsf{D}w \rVert^2
\end{aligned}
$$
이고 처음 두 항의 합은 $0$이다. $v = e_k$로 두면 $\nu\lambda_kc_k(u) = \ell(e_k)$이다.

**3의 증명.** $v \in \mathbf{H}^1_0(\Omega)^n$이면 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $\lVert v \rVert \le \frac{d}{\pi}\lVert \mathsf{D}v \rVert$이다. $M = \frac{d}{\pi}\lVert f \rVert + \lVert F \rVert$로 두면 $|\ell(v)| \le M\lVert \mathsf{D}v \rVert$이고, $v = u$를 넣어 $\nu\lVert \mathsf{D}u \rVert \le M$을 얻는다. 따라서
$$
\mathcal{F}(v) = \nu\langle \mathsf{D}u, \mathsf{D}v \rangle - \ell(v)
$$
는 $|\mathcal{F}(v)| \le 2M\lVert \mathsf{D}v \rVert$이고 $\mathcal{V}$의 원소에서 $0$이다. [[pressure-from-a-vanishing-functional|발산이 없는 시험함수에서 사라지는 범함수]]의 (1)이 $p$를 준다. 거꾸로 등식이 성립하고 $\operatorname{div} u = 0$이면 [[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (1)에 의해 $u \in V$이고, $v \in V$를 넣으면 $\operatorname{div} v = 0$이므로 $u$는 약한 해이다.

**4의 증명.** (i) $u = g + w$로 두면 구할 것은 모든 $v \in V$에서 $\nu\langle \mathsf{D}w, \mathsf{D}v \rangle = \ell(v) - \nu\langle \mathsf{D}g, \mathsf{D}v \rangle$인 $w \in V$이다. $F_{ij}$를 $F_{ij} + \nu\mathsf{D}_jg_i$로 바꾼 문제이므로 1에 의해 정확히 하나 있다.

(ii) 하한-상한 조건 항목의 (2)의 $\mathsf{S}$로 $g_0 = g - \mathsf{S}\operatorname{div} g$를 두면 $\operatorname{div} g_0 = 0$이고 $g - g_0 \in \mathbf{H}^1_0(\Omega)^n$이다. $\operatorname{div} u = 0$인 $u$에서 $u - g \in \mathbf{H}^1_0(\Omega)^n$인 것은 정확히 $u - g_0 \in V$일 때이므로 (i)을 $g_0$에 쓴다.

**5의 증명.** [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_\Omega u \in \mathbf{H}^1_0(\Omega)^n$이고 $\mathsf{D}_jJ_\Omega u_i = J_\Omega\partial_ju_i$이다. 발산이 $0$이므로 $J_\Omega u \in V$이다. $\varphi \in C_c^\infty(\Omega)^n$이면 부분적분에서
$$
\begin{aligned}
&\nu\sum_{i,j=1}^{n}\int_\Omega\partial_ju_i\,\partial_j\varphi_i \\
&\quad = \int_\Omega\langle f, \varphi \rangle + \int_\Omega p\operatorname{div}\varphi
\end{aligned}
$$
이다. $\varphi \in \mathcal{V}(\Omega)$이면 마지막 항이 $0$이고, $\mathcal{V}(\Omega)$가 주는 원소는 $V$에서 조밀하며 두 쪽은 연속이므로 $J_\Omega u$는 약한 해이다. $p$가 제곱적분가능하고 평균이 $0$이면 같은 식이 $\mathbf{H}^1_0(\Omega)^n$에서 조밀한 곳에서 성립하므로 (3)의 등식이 성립하고, 압력은 하나뿐이다.
:::

## 예시와 반례

:::example[원판을 휘젓는 힘]
$n = 2$, $\Omega$가 단위 원판이고 $f = (-x_2, x_1)$입니다. 극좌표에서 $f = re_\theta$이고
$$
u = \frac{r - r^3}{8\nu}\,e_\theta
$$
는 $r = 1$에서 $0$이며 $-\nu\operatorname{lap} u = f$, $\operatorname{div} u = 0$입니다. (5)에 의해 이것이 약한 해이고 압력은 $0$입니다. 힘이 하는 일은
$$
\begin{aligned}
\int_\Omega\langle f, u \rangle &= 2\pi\int_0^1\frac{r^2 - r^4}{8\nu}\,r\,dr \\
&= \frac{\pi}{48\nu}
\end{aligned}
$$
이고, (2)의 등식에서 $v = 0$을 넣어 보면 이것이 $\nu\lVert \mathsf{D}u \rVert^2$과 같습니다. 정상 흐름에서는 힘이 한 일이 모두 점성으로 사라집니다.
:::

:::example[기울기인 힘은 흐름을 만들지 않는다]
$\Omega$가 사슬 영역이고 $q \in \mathbf{H}^1(\Omega)$, $f = \mathsf{D}q$이면 모든 $v \in V$에서 $\langle f, v \rangle = 0$이므로 $u = 0$입니다. 압력은 $q$에서 평균을 뺀 것입니다. 물이 담긴 컵에 중력이 걸려도 물이 움직이지 않고 깊은 곳의 압력만 커지는 것이 이것입니다.
:::

:::counterexample[성분마다 푸아송 방정식을 풀면 발산이 0 이 되지 않는다]
단위 원판에서 $f = (1, 0)$이라 합니다. 압력을 잊고 성분마다 $-\nu\operatorname{lap} w_i = f_i$를 경계값 $0$으로 풀면 $w = \bigl(\frac{1 - r^2}{4\nu}, 0\bigr)$이고
$$
\operatorname{div} w = -\frac{x_1}{2\nu}
$$
입니다. 이 $w$는 부피를 지키지 않습니다. 실제로는 $f = \operatorname{grad} x_1$이므로 앞의 예에 의해 $u = 0$이고 압력이 $x_1$입니다. 고르게 미는 힘은 막힌 그릇 안에서 압력과 그대로 비깁니다.
:::

## 확인 질문

:::check[f 에 발산이 없고 벽을 뚫지 않는 부분만 남겨도 속도는 그대로인가?]
그렇습니다. $f$를 $H$의 원소와 기울기 $\mathsf{D}q$의 합으로 나누면 $v \in V$에서 $\langle \mathsf{D}q, v \rangle = 0$이므로 $\ell$은 달라지지 않습니다. 바뀌는 것은 압력뿐이고, 사슬 영역에서는 $q$에서 평균을 뺀 것만큼 줄어듭니다.
:::

:::check[점성계수를 두 배로 하면 속도와 압력은 어떻게 바뀌는가?]
속도는 절반이 되고 압력은 그대로입니다. $\nu u$가 $\nu$에 따르지 않는 문제의 해이기 때문입니다. 비선형항이 있으면 이렇게 간단하지 않습니다.
:::
