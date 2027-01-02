---
title: 노이만 고윳값은 영역에 단조가 아니다
title_en: Neumann Eigenvalues Are Not Monotone in the Domain
aliases: [노이만 고윳값의 단조성의 반례, 정사각형 안의 대각선 직사각형, no domain monotonicity for Neumann eigenvalues]
kind: proposition
field: partial-differential-equations
msc: ["35P15", "35J25"]
level: undergrad
summary: "한 변의 길이가 1 인 정사각형 안에 대각선을 따라 가늘고 긴 직사각형을 놓으면, 포함되는 쪽의 둘째 노이만 고윳값이 더 작다. 작은 정사각형을 놓으면 더 크다. 영역이 커질 때 작아지는 디리클레 고윳값과 달리 포함 관계만으로는 어느 쪽 부등식도 나오지 않는다."
requires: [open-set-in-metric-space, connected-space, orthogonal-matrix, orthogonal-matrices-2x2, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, sobolev-space-h1, zero-extension-and-zero-on-a-ball, weak-derivatives-of-classical-functions, dirichlet-eigenvalues-of-a-bounded-open-set, min-max-and-domain-monotonicity, gluing-and-extension-across-circles-and-faces, neumann-eigenvalues]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Restricted reverse monotonicity for Neumann spectrum, 반례 (p.59, 그림은 p.60)와 Theorem 10.3 (p.60)"
    checked: original
    note: "출처는 한 변의 길이가 1 인 정사각형에 긴 변의 길이가 √2(0.9) 인 직사각형을 넣은 예를 그림으로 보이고 둘째 고윳값 π² 과 π²/1.62 를 비교한다. 이 항목은 직사각형이 정사각형에 들어가는 조건을 두 변의 길이로 적고, 작은 정사각형과의 비교와 (3)을 더한다. 예시 '선분 하나를 빼기'는 영역에서 초곡면을 빼면 노이만 고윳값이 내려간다는 Theorem 10.3 뒤의 설명에 해당하는 보기이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mu_k(\Omega)$는 [[neumann-eigenvalues|노이만 고윳값]], $\lambda_k(\Omega)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 것이다. $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$와 영 연장 $\operatorname{ext}_\Omega$는 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다. $Q = (0, 1) \times (0, 1) \subseteq \mathbb{R}^2$이다.

$0 < t \le \ell$인 실수 $\ell$, $t$에 대하여
$$
\begin{aligned}
R_{\ell,t} = \Bigl\{&\Bigl(\frac12 + \frac{p - q}{\sqrt{2}},\ \frac12 + \frac{p + q}{\sqrt{2}}\Bigr) : \\
&|p| < \frac{\ell}{2},\ |q| < \frac{t}{2}\Bigr\}
\end{aligned}
$$
로 둔다. 이것은 [[open-set-in-metric-space|열린집합]]이고, 중심이 $Q$의 중심이고 긴 변이 $Q$의 대각선과 나란하며 두 변의 길이가 $\ell$과 $t$인 직사각형이다.

1. (대각선을 따라 놓은 직사각형) $\ell + t \le \sqrt{2}$이면 $R_{\ell,t} \subseteq Q$이다. $\mu_2(Q) = \pi^2$이고
   $$
   \mu_2(R_{\ell,t}) = \frac{\pi^2}{\ell^2}
   $$
   이다.
2. (어느 쪽으로도 단조가 아니다) $1 < \ell$이고 $\ell + t \le \sqrt{2}$이면 $R_{\ell,t} \subseteq Q$이지만 $\mu_2(R_{\ell,t}) < \mu_2(Q)$이다. 한편 $0 < c < 1$이고 $Q_c = (0, c) \times (0, c)$이면 $Q_c \subseteq Q$이고 $\mu_2(Q_c) > \mu_2(Q)$이다.
3. (디리클레 고윳값과 다른 점) $\ell + t \le \sqrt{2}$이면 모든 자연수 $k$에서 $\lambda_k(Q) \le \lambda_k(R_{\ell,t})$이다. 영 연장 $\operatorname{ext}_Q$는 $\mathbf{H}^1_0(R_{\ell,t})$를 $\mathbf{H}^1_0(Q)$ 안으로 보내지만 $\mathbf{H}^1(R_{\ell,t})$를 $\mathbf{H}^1(Q)$ 안으로 보내지 않는다. 상수함수 $1$이 주는 원소 $J_{R_{\ell,t}}1$의 영 연장은 $\mathbf{H}^1(Q)$의 원소가 아니다.
:::

:::english
Let $\mu_k(\Omega)$ be the Neumann eigenvalues and $\lambda_k(\Omega)$ the Dirichlet eigenvalues, and let $Q = (0, 1) \times (0, 1)$. For real $0 < t \le \ell$ put
$$
\begin{aligned}
R_{\ell,t} = \Bigl\{&\Bigl(\frac12 + \frac{p - q}{\sqrt{2}},\ \frac12 + \frac{p + q}{\sqrt{2}}\Bigr) : \\
&|p| < \frac{\ell}{2},\ |q| < \frac{t}{2}\Bigr\}.
\end{aligned}
$$
This is the open rectangle with side lengths $\ell$ and $t$, centred at the centre of $Q$, with its long side parallel to a diagonal of $Q$.

1. (A rectangle along the diagonal) If $\ell + t \le \sqrt{2}$, then $R_{\ell,t} \subseteq Q$. Moreover $\mu_2(Q) = \pi^2$ and
   $$
   \mu_2(R_{\ell,t}) = \frac{\pi^2}{\ell^2}.
   $$
2. (Not monotone in either direction) If $1 < \ell$ and $\ell + t \le \sqrt{2}$, then $R_{\ell,t} \subseteq Q$ but $\mu_2(R_{\ell,t}) < \mu_2(Q)$. On the other hand, if $0 < c < 1$ and $Q_c = (0, c) \times (0, c)$, then $Q_c \subseteq Q$ and $\mu_2(Q_c) > \mu_2(Q)$.
3. (The difference from Dirichlet eigenvalues) If $\ell + t \le \sqrt{2}$, then $\lambda_k(Q) \le \lambda_k(R_{\ell,t})$ for every natural number $k$. Zero extension $\operatorname{ext}_Q$ maps $\mathbf{H}^1_0(R_{\ell,t})$ into $\mathbf{H}^1_0(Q)$, but it does not map $\mathbf{H}^1(R_{\ell,t})$ into $\mathbf{H}^1(Q)$: the zero extension of the element $J_{R_{\ell,t}}1$ given by the constant function $1$ is not an element of $\mathbf{H}^1(Q)$.
:::

## 직관

테두리를 붙들어 맨 북은 작을수록 높은 소리를 냅니다. 작은 북의 떨림은 바깥을 $0$으로 채우면 큰 북의 떨림도 되므로, 큰 북에는 낮은 소리를 낼 모양이 더 많기 때문입니다.

테두리를 놓아 준 판에서는 이 말이 통하지 않습니다. $\mu_2$는 한쪽이 올라가고 다른 쪽이 내려가는 가장 느린 출렁임을 재고, 직사각형에서 그것을 정하는 것은 넓이가 아니라 긴 변의 길이입니다. 정사각형 안에는 정사각형의 변보다 긴 것을 대각선으로 놓을 수 있습니다. 그러면 들어간 쪽이 더 느리게 출렁입니다.

증명이 막히는 곳도 분명합니다. 놓아 준 판의 떨림은 테두리에서 $0$이 아니므로, 바깥을 $0$으로 채우면 테두리를 따라 높이가 뛰고 에너지가 유한한 모양이 아니게 됩니다.

## 증명

:::idea
직사각형을 돌리고 옮겨도 노이만 고윳값은 변하지 않으므로, 상자의 고윳값을 읽으면 된다. 남는 것은 직사각형이 정사각형 안에 들어가는지를 좌표로 확인하는 일이다.
:::

:::hint
$|p - q|$와 $|p + q|$는 모두 $|p| + |q|$ 이하이다.
:::

:::proof
**1의 증명.** $|p| < \ell/2$이고 $|q| < t/2$이면
$$
\begin{aligned}
\Bigl|\frac{p \pm q}{\sqrt{2}}\Bigr| &\le \frac{|p| + |q|}{\sqrt{2}} \\
&< \frac{\ell + t}{2\sqrt{2}} \le \frac12
\end{aligned}
$$
이므로 $R_{\ell,t}$의 점의 두 좌표는 모두 $0$과 $1$ 사이에 있다.

$Q_0 = (0, \ell) \times (0, t)$라 하자. [[gluing-and-extension-across-circles-and-faces|원과 면을 넘어 이어 붙이기와 늘이기]]의 (5)에 의해 상자에서는 포함사상 $\mathbf{H}^1 \to \mathbf{L}^2$가 콤팩트 작용소이므로 노이만 고윳값의 목록이 있다. $x \in Q_0$에 대하여 $p = x_1 - \ell/2$, $q = x_2 - t/2$로 두면 $R_{\ell,t} = \{Px + b : x \in Q_0\}$이다. 여기서
$$
P = \begin{pmatrix} 1/\sqrt{2} & -1/\sqrt{2} \\ 1/\sqrt{2} & 1/\sqrt{2} \end{pmatrix}
$$
은 [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 (1)에 의해 [[orthogonal-matrix|직교행렬]]이고 $b \in \mathbb{R}^2$이다. 노이만 고윳값의 (5)와 (6)에 의해 $\mu_2(R_{\ell,t}) = \mu_2(Q_0) = \pi^2/\ell^2$이고 $\mu_2(Q) = \pi^2$이다.

**2의 증명.** $1 < \ell$이면 (1)에 의해 $\mu_2(R_{\ell,t}) = \pi^2/\ell^2 < \pi^2$이다. 노이만 고윳값의 (6)에 의해 $\mu_2(Q_c) = \pi^2/c^2 > \pi^2$이다.

**3의 증명.** 첫 문장은 (1)의 포함과 [[min-max-and-domain-monotonicity|최소최대 원리와 영역의 단조성]]의 (3)의 (i)이다. $\mathbf{H}^1_0$에 관한 말은 영 연장과 공 위에서 0 인 원소의 (1)의 (i)이다.

$R = R_{\ell,t}$라 하고 $w = \operatorname{ext}_Q(J_R1)$이 $\mathbf{H}^1(Q)$의 원소라고 하자. $R$의 경계는 선분 네 개이므로 $Q$와의 공통부분은 $Q$에서 뺄 수 있는 집합이고, [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (2)의 (iii)에 의해 $w$는 $R$의 지시함수가 주는 원소이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (4)의 (i)에 의해 $\mathsf{D}_1w = \mathsf{D}_2w = 0$이고, 따라서 $w \in N_0(Q)$이다. $Q$는 [[connected-space|연결]]이므로 노이만 고윳값의 (2)에 의해 $w = \alpha J_Q1$인 실수 $\alpha$가 있다. $R$로 제한하면 $\alpha = 1$이고, $Q - \overline{R}$에 포함되는 작은 열린 공으로 제한하면 $\alpha = 0$이다. 점 $(1, 0)$은 $p = 0$, $q = -1/\sqrt{2}$인 점이고 $t/2 \le \sqrt{2}/4 < 1/\sqrt{2}$이므로 $\overline{R}$에 들지 않는다. 그래서 이 점에 충분히 가까운 $Q$의 점도 $\overline{R}$에 들지 않고, 그런 공이 있다. 모순이다.
:::

## 예시와 반례

:::example[수로 보기]
$\ell = 1.3$, $t = 0.05$이면 $\ell + t = 1.35 < \sqrt{2}$입니다. $\mu_2(R_{\ell,t}) = \pi^2/1.69$는 약 $5.84$이고 $\mu_2(Q) = \pi^2$은 약 $9.87$입니다. 넓이는 $0.065$로 정사각형의 15분의 1이 안 되는데도 더 느리게 출렁입니다. $\ell$을 $\sqrt{2}$에 가깝게 늘이고 $t$를 줄이면 $\mu_2(R_{\ell,t})$는 $\pi^2/2$에 얼마든지 가까워집니다.
:::

:::example[같은 직사각형의 디리클레 고윳값]
$\ell = 1.3$, $t = 0.05$일 때 $\lambda_1(R_{\ell,t}) = \pi^2(1/1.69 + 400)$은 약 $3954$이고 $\lambda_1(Q) = 2\pi^2$은 약 $19.7$입니다. 붙들어 맨 북에서는 좁은 폭이 소리를 아주 높게 만듭니다.
:::

:::example[선분 하나를 빼기]
$Q$에서 $x_1 = \frac12$인 점을 모두 뺀 열린집합을 $Q^*$라 합니다. 넓이는 그대로이고, $Q^*$는 직사각형 두 개로 이루어져 있습니다. 조각마다 포함사상이 콤팩트 작용소이므로 $Q^*$에서도 그렇고, $Q^*$는 연결이 아니므로 [[neumann-eigenvalues|노이만 고윳값]]의 (2)에 의해 $\mu_2(Q^*) = 0 < \pi^2 = \mu_2(Q)$입니다. 넓이가 $0$인 집합을 뺐을 뿐인데 고윳값이 내려갑니다.
:::

:::counterexample[번호마다 작은 것도 아니다]
$\mu_2(R_{\ell,t}) < \mu_2(Q)$라고 해서 다른 번호에서도 그런 것은 아닙니다. $\ell = 1.3$, $t = 0.05$일 때 $\mu_3(R_{\ell,t}) = 4\pi^2/1.69$는 약 $23.4$이고 $\mu_3(Q) = \pi^2$은 약 $9.87$이어서 순서가 뒤집힙니다.
:::

## 확인 질문

:::check[디리클레 고윳값의 단조성의 증명을 노이만 고윳값에 쓰면 어디에서 막히는가?]
작은 영역의 원소를 $0$으로 늘여 큰 영역의 원소로 보는 단계입니다. (3)에서 본 것처럼 영 연장이 $\mathbf{H}^1(Q)$에 들지 않을 수 있습니다. 거꾸로 큰 영역의 원소를 작은 영역으로 제한하면 $\mathbf{H}^1$에는 들지만, 에너지와 함께 $\mathbf{L}^2$의 노름도 줄어들어 둘의 비를 비교할 수 없습니다.
:::

:::check[한 구간이 다른 구간에 포함될 때 둘째 노이만 고윳값은 어떻게 되는가?]
유계인 열린구간 $(a, b)$에서 $\mu_2 = \pi^2/(b - a)^2$이므로 포함되는 구간의 $\mu_2$가 크거나 같습니다. 한 변수에서는 구간끼리 비교하면 단조입니다. 평면에서는 정사각형에 포함되는 직사각형의 긴 변이 정사각형의 변보다 길 수 있어서 이것이 깨집니다.
:::
