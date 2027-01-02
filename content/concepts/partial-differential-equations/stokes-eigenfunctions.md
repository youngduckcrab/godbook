---
title: 스토크스 고유함수
title_en: Stokes Eigenfunctions
aliases: [스토크스 작용소의 고유함수, 스토크스 고윳값, Stokes eigenvalues, eigenfunctions of the Stokes operator]
kind: theorem
field: partial-differential-equations
msc: ["35Q35", "35P15", "76D07"]
level: grad
summary: "발산이 없는 벡터장의 공간의 고유벡터가 영역 안쪽에서 매끄러운 벡터장이고 압력이 든 고유방정식을 만족한다는 것을 증명한다. 고윳값을 라플라시안의 디리클레 고윳값과 견주고, 단위 원판에서 고유함수를 베셀 함수로 적으며, 외력이 없는 느린 흐름이 모양을 지키며 줄어드는 것과 잇는다."
requires:
  - open-set-in-metric-space
  - solenoidal-spaces
  - dirichlet-eigenvalues-of-a-bounded-open-set
  - open-ball
  - divergence-and-the-inf-sup-condition
  - connected-space
  - bessel-function
  - pressure-from-a-vanishing-functional
  - weyl-lemma
  - smoothness-of-eigenfunctions
  - min-max-and-domain-monotonicity
  - first-dirichlet-eigenfunction
  - laplacian-eigenvalues-on-a-disc
  - vanishing-boundary-values-criterion
  - characterization-of-solenoidal-spaces
  - zeros-of-bessel-functions
  - stream-function-in-the-plane
  - bessel-recurrence-relations
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 느린 정상 흐름의 선형 방정식 (pp.50–51)"
    checked: original
    note: "출처는 비선형항을 버린 정상 방정식을 적는다. 이 항목은 그 방정식의 힘 자리에 속도의 상수배를 둔 고유방정식을 다룬다. 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $\Omega \subset \mathbb{R}^n$은 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. $V(\Omega)$, $H(\Omega)$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, 그 (2)의 수열을 $\lambda_k(V(\Omega))$로 쓴다. $\lambda_k(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]이다.

**스토크스 고유함수.** $\lambda$가 실수이고 $0 \ne u \in V(\Omega)$가 모든 $v \in V(\Omega)$에서
$$
\langle \mathsf{D}u, \mathsf{D}v \rangle = \lambda\langle u, v \rangle
$$
일 때 $u$를 고윳값 $\lambda$의 **스토크스 고유함수**(Stokes eigenfunction)라 한다. 그런 $\lambda$는 $\lambda_k(V(\Omega))$ 가운데 하나이고 양수이다. 다음이 성립한다.

1. (고유방정식) $u$가 고윳값 $\lambda$의 스토크스 고유함수이면 $u = J_\Omega U$인 매끄러운 $U : \Omega \to \mathbb{R}^n$이 정확히 하나 있다. $\Omega$에 포함되는 [[open-ball|열린 공]] $B$마다, 상수를 빼면 하나뿐인 조화함수 $P_B$가 있어 $B$에서
   $$
   \begin{gathered}
   -\operatorname{lap} U + \operatorname{grad} P_B = \lambda U, \\
   \operatorname{div} U = 0
   \end{gathered}
   $$
   이다. $\Omega$가 [[divergence-and-the-inf-sup-condition|사슬 영역]]이면 $\Omega$ 위의 조화함수 $P$ 하나를 모든 $P_B$ 대신 쓸 수 있다.
2. (디리클레 고윳값과의 비교)
   - (i) $m$이 $k/n$ 이상인 가장 작은 정수이면 $\lambda_k(V(\Omega)) \ge \lambda_m(\Omega)$이다.
   - (ii) $\Omega$가 [[connected-space|연결]]이면 $\lambda_1(V(\Omega)) > \lambda_1(\Omega)$이다.
   - (iii) $\Omega \subseteq \Omega'$이고 $\Omega'$이 유계 열린집합이면 모든 $k$에서 $\lambda_k(V(\Omega')) \le \lambda_k(V(\Omega))$이다.
3. (원판의 소용돌이) $n = 2$이고 $\Omega$가 단위 원판이며 $j_{1,m}$이 [[bessel-function|베셀 함수]] $\operatorname{J}_1$의 $m$번째 양의 영점이라 하자. 극좌표로
   $$
   U = \operatorname{J}_1(j_{1,m}r)\,e_\theta
   $$
   인 벡터장은 고윳값 $j_{1,m}^2$의 스토크스 고유함수를 주고, 압력은 상수이다. 따라서
   $$
   5.76 < \lambda_1(V(\Omega)) < 14.75
   $$
   이다.
4. (모양을 지키는 감쇠) $\nu > 0$이고 $U$와 $P_B$가 (1)과 같으면 $u(x, t) = e^{-\nu\lambda t}U(x)$와 $p(x, t) = \nu e^{-\nu\lambda t}P_B(x)$는 $B \times \mathbb{R}$에서
   $$
   \begin{gathered}
   \partial_tu - \nu\operatorname{lap} u + \operatorname{grad} p = 0, \\
   \operatorname{div} u = 0
   \end{gathered}
   $$
   을 만족한다.

주기 상자에서는 공간 $H$와 $V$ 항목의 (4)의 기저가 같은 구실을 하고, 압력이 상수이다.
:::

:::english
Let $n \ge 2$ and let $\Omega \subset \mathbb{R}^n$ be a nonempty bounded open set. $V(\Omega)$ and $H(\Omega)$ are those of the item on the spaces $H$ and $V$, $\lambda_k(V(\Omega))$ is the sequence in its (2), and $\lambda_k(\Omega)$ are the Dirichlet eigenvalues of $\Omega$. A Stokes eigenfunction with eigenvalue $\lambda$ is $0 \ne u \in V(\Omega)$ with $\langle \mathsf{D}u, \mathsf{D}v \rangle = \lambda\langle u, v \rangle$ for all $v \in V(\Omega)$.

1. (The eigenvalue equation) Then $u = J_\Omega U$ for exactly one smooth $U$, and on every open ball $B \subseteq \Omega$ there is a harmonic $P_B$, unique up to a constant, with $-\operatorname{lap} U + \operatorname{grad} P_B = \lambda U$ and $\operatorname{div} U = 0$ in $B$. If $\Omega$ is a chain domain, one harmonic $P$ on $\Omega$ serves for all $B$.
2. (Comparison with Dirichlet eigenvalues) (i) $\lambda_k(V(\Omega)) \ge \lambda_m(\Omega)$, where $m$ is the least integer with $m \ge k/n$. (ii) $\lambda_1(V(\Omega)) > \lambda_1(\Omega)$ if $\Omega$ is connected. (iii) $\lambda_k(V(\Omega')) \le \lambda_k(V(\Omega))$ if $\Omega \subseteq \Omega'$ and $\Omega'$ is bounded and open.
3. (Eddies in a disc) Let $\Omega$ be the unit disc and $j_{1,m}$ the $m$-th positive zero of $\operatorname{J}_1$. The field $\operatorname{J}_1(j_{1,m}r)e_\theta$ gives a Stokes eigenfunction with eigenvalue $j_{1,m}^2$ and constant pressure. Hence $5.76 < \lambda_1(V(\Omega)) < 14.75$.
4. (Decay without change of shape) For $\nu > 0$ and $U$, $P_B$ as in (1), $u = e^{-\nu\lambda t}U$ and $p = \nu e^{-\nu\lambda t}P_B$ satisfy $\partial_tu - \nu\operatorname{lap} u + \operatorname{grad} p = 0$ and $\operatorname{div} u = 0$ in $B \times \mathbb{R}$.

In the periodic box the basis in (4) of the item on $H$ and $V$ plays the same part, with constant pressure.
:::

## 직관

북의 막은 고유한 진동의 모양을 가지고, 그 모양들을 더하면 어떤 떨림도 만들 수 있습니다. 스토크스 고유함수는 느린 흐름에서 같은 구실을 합니다. 진동하는 대신 줄어든다는 점이 다릅니다. 외력이 없을 때 고유함수 모양의 흐름은 모양을 그대로 지킨 채 $e^{-\nu\lambda t}$로 줄어듭니다. $\lambda$가 큰 잔 소용돌이일수록 빨리 사라집니다.

라플라시안의 고유함수와 다른 점은 압력입니다. 부피를 지키라는 제약 때문에 $-\operatorname{lap} U$는 $\lambda U$와 정확히 같지 않고 기울기만큼 차이가 납니다. 견줄 수 있는 벡터장이 줄었으므로 최솟값은 커집니다. (2)의 (ii)는 이 차이가 실제로 있다는 말입니다. 모든 성분을 막의 첫째 모양으로 잡으면 발산이 $0$이 될 수 없기 때문입니다.

원판에서 가장 단순한 고유함수는 통째로 도는 소용돌이입니다. 중심과 벽에서 멈추고 그 사이에서 가장 빨리 돕니다.

## 증명

:::idea
공에서 압력을 되찾고, 기울기인 시험장으로 그것이 조화함수임을 본다. 속도에서 $\lambda^{-1}$배의 압력의 기울기를 빼면 성분마다 라플라시안의 고유방정식이 남는다. 고윳값의 비교는 최소최대 원리이고, 원판에서는 베셀 함수를 직접 확인한다.
:::

:::hint
$P$가 조화함수일 때 $\partial_iP$에 $-\operatorname{lap} - \lambda$를 하면 무엇이 됩니까?
:::

:::proof
고유벡터의 기저로 펼치면 $(\lambda_k(V(\Omega)) - \lambda)c_k(u) = 0$이 모든 $k$에서 성립하므로, $u \ne 0$이면 $\lambda$는 $\lambda_k(V(\Omega))$ 가운데 하나이다.

**1의 증명.** $B \subseteq \Omega$가 열린 공이라 하자. $\varphi \in C_c^\infty(\Omega)^n$에서 $\mathcal{F}(\varphi) = \langle \mathsf{D}u, \mathsf{D}J_\Omega\varphi \rangle - \lambda\langle u, J_\Omega\varphi \rangle$는 $\mathcal{V}(\Omega)$에서 $0$이고, $B$의 시험함수에서는 푸앵카레–프리드릭스 부등식에 의해 $\lVert D\varphi \rVert_B$의 상수배로 눌린다. [[pressure-from-a-vanishing-functional|발산이 없는 시험함수에서 사라지는 범함수]]의 (2)에 의해 $\mathcal{F}(\varphi) = \langle p_B, J_B\operatorname{div}\varphi \rangle$인 $p_B \in \mathbf{L}^2_0(B)$가 있다.

$\eta \in C_c^\infty(B)$이고 $\varphi = \operatorname{grad}\eta$이면 $\operatorname{div} u = 0$이므로 $\langle \mathsf{D}u, \mathsf{D}J_\Omega\varphi \rangle = 0$이고 $\langle u, J_\Omega\varphi \rangle = 0$이다. 따라서 $\langle p_B, J_B\operatorname{lap}\eta \rangle = 0$이고, [[weyl-lemma|바일의 보조정리]]의 (3)에 의해 $p_B = J_BP_B$인 조화함수 $P_B$가 있다.

$\eta \in C_c^\infty(B)$를 $i$번째 성분으로 하고 나머지 성분이 $0$인 $\varphi$를 넣으면
$$
\begin{aligned}
&-\langle u_i, J_\Omega(\operatorname{lap}\eta + \lambda\eta) \rangle \\
&\quad = -\int_B(\partial_iP_B)\,\eta
\end{aligned}
$$
이다. $\partial_iP_B$는 조화함수이므로
$$
\begin{aligned}
&\int_B\partial_iP_B(\operatorname{lap}\eta + \lambda\eta) \\
&\quad = \lambda\int_B(\partial_iP_B)\,\eta
\end{aligned}
$$
이다. 폐포가 $B$에 포함되는 더 작은 공 $B'$에서 $\partial_iP_B$는 유계이다. $w_i = \operatorname{res}_{B'}u_i - \lambda^{-1}J_{B'}\partial_iP_B$로 두면 모든 $\eta \in C_c^\infty(B')$에서 $\langle w_i, J_{B'}(\operatorname{lap}\eta + \lambda\eta) \rangle = 0$이고, [[smoothness-of-eigenfunctions|고유함수의 매끄러움]]의 (1)에 의해 $w_i$는 $-\operatorname{lap} W_i = \lambda W_i$인 매끄러운 함수 $W_i$로 주어진다. 그러므로 $B'$에서 $u_i$는 매끄러운 $U_i = W_i + \lambda^{-1}\partial_iP_B$로 주어지고
$$
\begin{aligned}
-\operatorname{lap} U_i &= \lambda W_i \\
&= \lambda U_i - \partial_iP_B
\end{aligned}
$$
이다. 이런 공마다의 함수는 겹치는 곳에서 같으므로 $\Omega$ 위의 $U$ 하나를 이룬다. $P_B$의 기울기가 정해지므로 $P_B$는 상수를 빼면 하나뿐이다.

$\Omega$가 사슬 영역이면 $\mathcal{F}$를 $\mathbf{H}^1_0(\Omega)^n$의 범함수로 보고 같은 항목의 (1)을 쓴다. 얻은 $p \in \mathbf{L}^2_0(\Omega)$에 $\varphi = \operatorname{grad}\eta$의 논법을 $\Omega$에서 쓰면 $p$는 $\Omega$ 위의 조화함수 $P$로 주어지고, $B$에서 $P$와 $P_B$는 상수만큼 다르다.

**2의 증명.** (i) $W = \mathbf{H}^1_0(\Omega)^n$의 형식 $\langle \mathsf{D}v, \mathsf{D}u \rangle$와 $\mathbf{L}^2(\Omega)^n$의 내적에서, 디리클레 고유벡터 하나를 성분 하나에 놓고 나머지를 $0$으로 둔 것들이 고유벡터의 정규직교 기저이다. 그러므로 $W$의 고윳값의 목록은 $\lambda_1(\Omega), \lambda_2(\Omega), \dots$을 저마다 $n$번씩 되풀이한 것이고 $k$번째는 $\lambda_m(\Omega)$이다. 포함사상 $V(\Omega) \to W$에 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (2)를 쓴다.

(iii) $V(\Omega)$의 원소를 $0$으로 늘이면 $V(\Omega')$의 원소이고 두 노름이 같으므로 같은 (2)를 쓴다.

(ii) (i)에서 $\lambda_1(V(\Omega)) \ge \lambda_1(\Omega)$이다. 같다고 하고 $u \in V(\Omega)$가 그 고유함수라 하자. $\sum_i(\lVert \mathsf{D}u_i \rVert^2 - \lambda_1(\Omega)\lVert u_i \rVert^2) = 0$이고 각 항이 $0$ 이상이므로 모두 $0$이다. 디리클레 고윳값 항목의 (1)의 (ii)와 [[first-dirichlet-eigenfunction|첫째 고유함수의 부호]]의 (1)에 의해 $u_i = a_iq$인 $0 \ne a \in \mathbb{R}^n$과 $0 \ne q \in \mathbf{H}^1_0(\Omega)$가 있다. $\operatorname{div} u = \sum_ia_i\mathsf{D}_iq = 0$이다. 한편 $s(x) = \langle a, x \rangle$는 $\Omega$에서 유계이고, $\zeta \in C_c^\infty(\Omega)$이면 $\sum_i\int a_i\partial_i(s\zeta^2) = 0$에서
$$
\begin{aligned}
&|a|^2\lVert J_\Omega\zeta \rVert^2 \\
&\quad = -2\Bigl\langle \mathsf{M}_sJ_\Omega\zeta, \sum_{i=1}^{n}a_i\mathsf{D}_iJ_\Omega\zeta \Bigr\rangle
\end{aligned}
$$
이다. 두 쪽은 $\mathbf{H}^1$의 노름에 대해 연속이므로 $q$에서도 성립하고, $|a|^2\lVert q \rVert^2 = 0$이 된다. 모순이다.

**3의 증명.** $j = j_{1,m}$으로 쓰자. 베셀 함수의 거듭제곱급수에서 $\operatorname{J}_1(jr)/r$은 $r^2$의 수렴하는 거듭제곱급수이므로 $U(x) = \frac{\operatorname{J}_1(jr)}{r}(-x_2, x_1)$은 $\mathbb{R}^2$에서 매끄럽다. $U$의 성분은 $-\operatorname{J}_1(jr)\sin\theta$와 $\operatorname{J}_1(jr)\cos\theta$이다. [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (1)에 의해 $-\operatorname{lap} U = j^2U$이고 $r = 1$에서 $U = 0$이다. 지름 방향의 성분이 없고 크기가 $\theta$에 따르지 않으므로 $\operatorname{div} U = 0$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)와 [[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (1)에 의해 $J_\Omega U \in V(\Omega)$이다. $-\operatorname{lap} U = j^2U$에 시험함수를 곱해 부분적분하면 고유함수의 등식이 $\mathcal{V}(\Omega)$에서, 따라서 $V(\Omega)$에서 성립한다.

[[zeros-of-bessel-functions|베셀 함수의 영점]]의 (4)에서 $j_{1,1} < 3.84$이므로 $\lambda_1(V(\Omega)) \le j_{1,1}^2 < 14.75$이다. 같은 곳에서 $j_{0,1} > 2.40$이다. $\Phi = \operatorname{J}_0(j_{0,1}r)$는 원판에서 양수이고 경계에서 $0$이며 $-\operatorname{lap}\Phi = j_{0,1}^2\Phi$이므로 앞에서처럼 $\mathbf{H}^1_0(\Omega)$의 고유벡터를 준다. 첫째 고유함수의 부호의 (3)에 의해 $\lambda_1(\Omega) = j_{0,1}^2 > 5.76$이다. (ii)를 쓴다.

**4의 증명.** $\partial_tu = -\nu\lambda u$이고 $-\nu\operatorname{lap} u + \operatorname{grad} p = \nu e^{-\nu\lambda t}(-\operatorname{lap} U + \operatorname{grad} P_B) = \nu\lambda u$이다.
:::

## 예시와 반례

:::example[컵 속의 소용돌이가 멈추는 데 걸리는 시간]
반지름이 $a$인 원판에서는 길이를 $a$로 재어 고윳값이 $a^{-2}$배가 됩니다. 물에서 $\nu = 10^{-6}\,\mathrm{m^2/s}$이고 $a = 0.04\,\mathrm{m}$이면 $j_{1,1}^2 \approx 14.68$에서
$$
\begin{aligned}
\frac{1}{\nu\lambda} &\approx \frac{0.0016}{10^{-6} \times 14.68}\,\mathrm{s} \\
&\approx 109\,\mathrm{s}
\end{aligned}
$$
입니다. 통째로 도는 소용돌이는 고유함수 $U$가 만드는 원심력이 기울기라서 비선형항이 압력으로 흡수되고, 이 계산이 나비에–스토크스 방정식에서도 그대로 맞습니다. 실제 찻잔은 바닥이 있어서 더 빨리 멈춥니다. 바닥 가까이에서 생기는 흐름이 회전을 훨씬 빨리 없애기 때문입니다.
:::

:::example[압력이 상수가 아닌 고유함수]
단위 원판에서 $j = j_{2,1}$이라 하고 [[stream-function-in-the-plane|평면의 흐름 함수]]의 꼴로 $U = (\partial_2\psi, -\partial_1\psi)$,
$$
\psi = \bigl(\operatorname{J}_1(jr) - \operatorname{J}_1(j)\,r\bigr)\cos\theta
$$
라 합니다. $r = 1$에서 $\psi = 0$이고, $r$에 대한 미분은 $j\operatorname{J}_1'(j) - \operatorname{J}_1(j) = -j\operatorname{J}_2(j) = 0$입니다([[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (2)). 그러므로 $U$는 벽에서 멈춥니다. $-\operatorname{lap}\psi = j^2\operatorname{J}_1(jr)\cos\theta = j^2(\psi + \operatorname{J}_1(j)x_1)$이므로
$$
\begin{gathered}
-\operatorname{lap} U + \operatorname{grad} P = j^2U, \\
P = j^2\operatorname{J}_1(j)\,x_2
\end{gathered}
$$
입니다. 고윳값은 $j_{2,1}^2 \approx 26.4$이고, 소용돌이 두 개가 나란히 반대로 도는 모양입니다. 압력은 상수가 아니라 일차함수입니다.
:::

:::counterexample[막의 고유함수를 성분으로 쓰면 스토크스 고유함수가 되지 않는다]
단위 원판에서 $\Phi = \operatorname{J}_0(j_{0,1}r)$는 막의 첫째 고유함수입니다. 벡터장 $(\Phi, 0)$은 벽에서 $0$이고 성분마다 $-\operatorname{lap}\Phi = j_{0,1}^2\Phi$이지만
$$
\begin{aligned}
\operatorname{div}(\Phi, 0) &= \partial_1\Phi \\
&= -j_{0,1}\operatorname{J}_1(j_{0,1}r)\cos\theta
\end{aligned}
$$
는 $0$이 아니므로 $V(\Omega)$의 원소를 주지 않습니다. 모든 유체가 한쪽으로 함께 가려 하면 막힌 그릇에서는 부피가 지켜지지 않습니다. 그래서 $j_{0,1}^2 \approx 5.78$은 (3)의 아래 한계일 뿐 스토크스 고윳값의 최솟값이 아닙니다.
:::

:::remark[원판의 첫째 고윳값]
(3)에서 $j_{1,1}^2$이 실제로 $\lambda_1(V(\Omega))$인지는 증명하지 않았습니다. 증명한 것은 두 한계뿐입니다.
:::

## 확인 질문

:::check[고유함수에서 압력이 상수이면 성분마다 무엇을 만족하는가?]
성분마다 $-\operatorname{lap} U_i = \lambda U_i$이고 경계에서 $0$이므로 $\lambda$는 라플라시안의 디리클레 고윳값이기도 합니다. 원판의 $j_{1,m}^2$이 그렇습니다. 압력이 상수가 아닌 고유함수에서는 그럴 까닭이 없습니다.
:::

:::check[영역을 두 배로 키우면 가장 천천히 줄어드는 흐름의 수명은 어떻게 되는가?]
$\lambda_1(V(\Omega))$가 $\frac14$배가 되므로 수명은 네 배가 됩니다. 점성이 길이 $a$를 건너는 데 걸리는 시간은 $a^2/\nu$에 비례합니다.
:::
