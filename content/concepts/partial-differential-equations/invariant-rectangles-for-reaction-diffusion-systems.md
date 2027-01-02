---
title: 지켜지는 직사각형과 음이 아닌 해
title_en: "Invariant Rectangles and Nonnegative Solutions"
aliases: [지켜지는 직사각형, 불변 직사각형, 음이 아닌 해의 보존, 준양성과 음이 아닌 해, invariant rectangle, invariant region, positively invariant rectangle, preservation of nonnegativity]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B50", "35K45", "92D25"]
level: grad
summary: 반응항이 직사각형의 면마다 바깥쪽을 향하지 않으면, 직사각형에서 출발한 반응확산 연립방정식의 해는 나가지 않는다. 확산계수는 성분마다 달라도 된다. 유계인 직사각형이면 해는 모든 시각에 있고, 반응항이 준양성이면 음이 아닌 해는 음이 아니다.
requires: [mild-solutions-of-reaction-diffusion-equations, maximal-solutions-of-reaction-diffusion-equations, comparison-on-space-time-regions, reaction-diffusion-on-bounded-domains, reflection-method-for-reaction-diffusion, reaction-diffusion-equation, mass-action-kinetics, classical-reaction-diffusion-systems]
proof: full
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절 식 (1.3) (p.1), Proposition 2.1 의 증명 (p.4)"
    checked: original
    note: "출처는 방정식이 하나일 때 f(u) < 0 (u > 1) 이라는 조건 (1.3)에서 상수 max{1, sup φ} 가 윗해임을 쓴다. 이것은 성분이 하나이고 아래쪽 면이 0 인 직사각형의 경우이고, 예시 '방정식이 하나일 때'의 [0, K] 와 같은 발상이다. 연립방정식의 (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수, $f : \mathbb{R}^m \to \mathbb{R}^m$은 국소 립시츠, $d_1, \dots, d_m > 0$이고, 방정식은 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (1 \le i \le m)
$$
이다. **확산계수는 서로 달라도 된다.** 국소 립시츠와 적분방정식의 해는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이다. 다음 세 자리에서 최대 해 $u$와 최대 존재 시각 $T^*$를 생각한다. $u_0$은 처음 값이다.

- (가) $\mathbb{R}^n$에서, $u_0$은 유계인 연속함수이다([[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]).
- (나) 열린 상자 $\mathsf{B}$에서 모든 면에 노이만 조건을 주고, $u_0 \in C(\overline{\mathsf{B}}; \mathbb{R}^m)$이다([[reflection-method-for-reaction-diffusion|반사법]]의 (1)).
- (다) 경계의 모든 점에서 바깥 공 조건을 만족하는 유계 열린집합 $\Omega$에서 경계값이 $0$이고, $u_0$은 $\Omega$에서 유계인 연속함수이다([[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]).

**직사각형.** $1 \le i \le m$마다 $\alpha_i \in \mathbb{R} \cup \{-\infty\}$, $\beta_i \in \mathbb{R} \cup \{\infty\}$, $\alpha_i \le \beta_i$이고
$$
\begin{aligned}
\mathsf{R} = \{y \in \mathbb{R}^m &: \alpha_i \le y_i \le \beta_i \\
&\quad (1 \le i \le m)\}
\end{aligned}
$$
라 하자. 다음이 모든 $i$에서 성립할 때 $f$가 $\mathsf{R}$의 **면에서 바깥을 향하지 않는다**고 한다.

- $\alpha_i > -\infty$이면, $y \in \mathsf{R}$이고 $y_i = \alpha_i$인 모든 $y$에서 $f_i(y) \ge 0$이다.
- $\beta_i < \infty$이면, $y \in \mathsf{R}$이고 $y_i = \beta_i$인 모든 $y$에서 $f_i(y) \le 0$이다.

끝이 무한한 쪽에는 조건이 없다. 모든 처음 값 $u_0$이 $\mathsf{R}$에서 값을 가지면 $0 \le t < T^*$에서 $u$도 $\mathsf{R}$에서 값을 가질 때 $\mathsf{R}$를 **지켜지는 직사각형**(invariant rectangle)이라 한다.

1. (**직사각형을 나가지 않는다**) (가)에서 $f$가 $\mathsf{R}$의 면에서 바깥을 향하지 않으면 $\mathsf{R}$는 지켜진다. $\mathsf{R}$가 유계이면 $\mathsf{R}$에서 출발한 해의 $T^*$는 $\infty$이다.
2. (**경계조건이 있을 때**) (나)에서도 (1)이 성립한다. (다)에서는 $0 \in \mathsf{R}$이면 (1)이 성립한다.
3. (**음이 아닌 해**) $f$가 [[mass-action-kinetics|준양성]]이고 $u_0 \ge 0$이면(성분마다), 세 자리 모두에서 $0 \le t < T^*$일 때 $u \ge 0$이다.
4. (**거꾸로**) $f$가 $\mathsf{R}$의 어느 면에서 바깥을 향하면, 곧 위의 조건을 어기는 $i$와 $y \in \mathsf{R}$가 있으면, 처음 값이 상수 $y$인 (가)와 (나)의 해는 모든 작은 $t > 0$에서 $\mathsf{R}$ 밖에 있다. 따라서 (가)와 (나)에서 $\mathsf{R}$가 지켜지는 것은 정확히 $f$가 $\mathsf{R}$의 면에서 바깥을 향하지 않을 때이다.
5. (**두 보기**) $f$는 [[classical-reaction-diffusion-systems|자주 쓰는 반응확산 연립방정식]]의 것이다.
   - (i) 경쟁 모형에서 $K_1, K_2 \ge 1$이면 $0 \le u \le K_1$, $0 \le v \le K_2$인 직사각형은 지켜진다.
   - (ii) 피츠휴–나구모 모형에서 $A \ge 1$이고 $(A - 1)(A - a) \ge \frac{1}{\gamma}$이면 $|u| \le A$, $|v| \le \frac{A}{\gamma}$인 직사각형은 지켜진다. $A = 1 + \frac{1}{\sqrt{\gamma}}$이면 언제나 그렇고, 그보다 큰 $A$도 모두 그렇다.

   따라서 $d_1, d_2 > 0$이 무엇이든, (가)와 (나)에서 경쟁 모형의 $u_0 \ge 0$인 해와 피츠휴–나구모 모형의 모든 해는 모든 시각에 있고 유계이다.
:::

:::english
Let $n, m$ be natural numbers, $f : \mathbb{R}^m \to \mathbb{R}^m$ locally Lipschitz, $d_1, \dots, d_m > 0$, and consider $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$, $1 \le i \le m$. **The diffusion coefficients may differ.** We consider the maximal solution $u$ with initial value $u_0$ and its maximal existence time $T^*$ in three settings: (가) on $\mathbb{R}^n$ with $u_0$ bounded and continuous; (나) on an open box $\mathsf{B}$ with the Neumann condition on all faces and $u_0 \in C(\overline{\mathsf{B}}; \mathbb{R}^m)$; (다) on a bounded open set $\Omega$ satisfying the exterior ball condition at every boundary point, with boundary value $0$ and $u_0$ bounded and continuous on $\Omega$.

**Rectangles.** Let $\alpha_i \in \mathbb{R} \cup \{-\infty\}$, $\beta_i \in \mathbb{R} \cup \{\infty\}$, $\alpha_i \le \beta_i$, and $\mathsf{R} = \{y : \alpha_i \le y_i \le \beta_i\ (1 \le i \le m)\}$. We say that $f$ **does not point outward on the faces** of $\mathsf{R}$ if for every $i$: when $\alpha_i > -\infty$, $f_i(y) \ge 0$ for all $y \in \mathsf{R}$ with $y_i = \alpha_i$; when $\beta_i < \infty$, $f_i(y) \le 0$ for all $y \in \mathsf{R}$ with $y_i = \beta_i$. There is no condition at infinite ends. We call $\mathsf{R}$ an **invariant rectangle** if for every initial value $u_0$ with values in $\mathsf{R}$ the solution $u$ has values in $\mathsf{R}$ for $0 \le t < T^*$.

1. (**Solutions do not leave the rectangle**) In setting (가), if $f$ does not point outward on the faces of $\mathsf{R}$, then $\mathsf{R}$ is invariant. If $\mathsf{R}$ is bounded, solutions starting in $\mathsf{R}$ have $T^* = \infty$.
2. (**With boundary conditions**) (1) holds in setting (나), and in setting (다) if $0 \in \mathsf{R}$.
3. (**Nonnegative solutions**) If $f$ is quasi-positive and $u_0 \ge 0$ componentwise, then $u \ge 0$ for $0 \le t < T^*$ in all three settings.
4. (**Converse**) If $f$ points outward on some face, that is, if some $i$ and $y \in \mathsf{R}$ violate the condition, then in settings (가) and (나) the solution with constant initial value $y$ is outside $\mathsf{R}$ for all small $t > 0$. Hence in these settings $\mathsf{R}$ is invariant if and only if $f$ does not point outward on its faces.
5. (**Two examples**) Let $f$ be as in the item on classical reaction–diffusion systems. (i) In the competition model, the rectangle $0 \le u \le K_1$, $0 \le v \le K_2$ is invariant if $K_1, K_2 \ge 1$. (ii) In the FitzHugh–Nagumo model, the rectangle $|u| \le A$, $|v| \le \frac{A}{\gamma}$ is invariant if $A \ge 1$ and $(A - 1)(A - a) \ge \frac{1}{\gamma}$; this is so for $A = 1 + \frac{1}{\sqrt{\gamma}}$ and for every larger $A$. Hence, for all $d_1, d_2 > 0$, in settings (가) and (나) the solutions of the competition model with $u_0 \ge 0$ and all solutions of the FitzHugh–Nagumo model exist for all time and are bounded.
:::

## 직관

공간이 없으면 이 정리는 그림 한 장입니다. 상미분방정식 $y' = f(y)$의 화살표가 직사각형의 둘레에서 모두 안쪽을 보거나 둘레를 따라 흐르면, 안에서 출발한 점은 나가지 못합니다.

확산이 있으면 점 하나가 아니라 공간의 점마다 하나씩, 점들의 무리가 움직입니다. 확산은 이웃끼리 값을 섞습니다. 어떤 성분이 어느 자리에서 가장 크다면 섞는 일은 그 값을 낮출 뿐입니다. 그래서 한 성분의 최댓값이 면 $y_i = \beta_i$에 닿은 순간에 그것을 밀어 올릴 수 있는 것은 반응뿐이고, 반응이 바깥을 향하지 않으면 넘지 못합니다.

왜 하필 직사각형일까요? 성분마다 섞이는 빠르기가 다르기 때문입니다. 반응이 없고 빠르기가 모두 같으면 이웃의 값을 벡터째로 평균하는 셈이라, 볼록한 닫힌집합이면 무엇이든 나가지 않습니다. 빠르기가 다르면 성분이 저마다 따로 평균되므로, 성분마다의 범위로 정해진 집합이 아니면 볼록하더라도 나갈 수 있습니다. 아래의 반례가 이것을 보여 줍니다.

## 증명

:::idea
직사각형 밖에서는 안쪽으로 끌어당기도록 반응항을 고친다. 고친 방정식의 해에서 $u_i > \beta_i$인 곳만 떼어 보면 $u_i$는 열방정식의 아랫해이고, 그 둘레에서는 $u_i \le \beta_i$이다. 그래서 그런 곳은 없다. 나가지 않는 해는 본래의 방정식도 만족한다.
:::

:::hint
$\pi(y)$를 $y$의 성분을 하나씩 $[\alpha_i, \beta_i]$로 잘라 낸 점이라 하고 $\hat{f}(y) = f(\pi(y)) - (y - \pi(y))$를 보라.
:::

:::hint
(다)에서는 $t = 0$의 경계점에서 해가 연속이 아닐 수 있다. 짧은 시간 $\tau$ 뒤에 $u_i \le \beta_i + A\tau$라는 것에서 시작한다.
:::

:::proof
**고친 반응항.** $\pi : \mathbb{R}^m \to \mathsf{R}$를 $i$째 성분이 $\min(\max(y_i, \alpha_i), \beta_i)$인 함수라 하자. $|\pi(y) - \pi(z)| \le |y - z|$이므로
$$
\hat{f}(y) = f(\pi(y)) - (y - \pi(y))
$$
는 국소 립시츠이고, $\mathsf{R}$에서 $\hat{f} = f$이다. $f$가 $\mathsf{R}$의 면에서 바깥을 향하지 않는다고 하자. $y_i > \beta_i$이면 $\pi(y) \in \mathsf{R}$의 $i$째 성분이 $\beta_i$이므로
$$
\begin{aligned}
\hat{f}_i(y) &= f_i(\pi(y)) - (y_i - \beta_i) \\
&\le 0
\end{aligned} \quad (\mathrm{A})
$$
이다. $y_i < \alpha_i$이면 $\hat{f}_i(y) \ge 0$이다.

**1의 증명.** $u_0$의 값이 $\mathsf{R}$에 든다고 하고, 반응항이 $\hat{f}$이고 처음 값이 $u_0$인 최대 해를 $\hat{u}$, 그 최대 존재 시각을 $\hat{T}$라 하자. $0 < T < \hat{T}$이고 $\beta_i < \infty$라 하자.
$$
\begin{aligned}
G = \{(x, t) &\in \mathbb{R}^n \times (0, T] : \\
&\quad \hat{u}_i(x, t) > \beta_i\}
\end{aligned}
$$
는 $\mathbb{R}^n \times (0, T]$의 열린집합이고, $(\mathrm{A})$에 의해 $G$에서 $\partial_t\hat{u}_i \le d_i\operatorname{lap}\hat{u}_i$이다. 곧 $\hat{u}_i$는 $G$에서 $\partial_tw = d_i\operatorname{lap} w$의 고전적인 아랫해이다. $\overline{G} - G$의 점에서는 $t = 0$이거나 $\hat{u}_i \le \beta_i$이고, $t = 0$이면 $\hat{u}_i = u_{0,i} \le \beta_i$이다. 상수 $\beta_i$는 해이고 두 함수는 유계이므로 [[comparison-on-space-time-regions|시공간 영역 위의 비교 원리]]의 (5)에 의해 $G$에서 $\hat{u}_i \le \beta_i$이다. 그래서 $G = \emptyset$이다. $\alpha_i > -\infty$이면 $-\hat{u}_i$에 같은 논증을 써서 $\hat{u}_i \ge \alpha_i$를 얻는다. 따라서 $\hat{u}$는 $\mathsf{R}$에서 값을 갖는다.

$\hat{f}(\hat{u}) = f(\hat{u})$이므로 $\hat{u}$는 본래의 방정식의 적분방정식의 해이기도 하다. 적분방정식의 해의 (2)에 의해 두 해가 모두 있는 시각에서 $\hat{u} = u$이다. $\hat{T} < T^*$이면 $\hat{u} = u$가 $[0, \hat{T})$에서 유계이고, $T^* < \hat{T}$이면 $u = \hat{u}$가 $[0, T^*)$에서 유계이므로, 어느 쪽이나 최대 존재 시각과 폭발의 양자택일의 (2)에 어긋난다. 그래서 $\hat{T} = T^*$이고 $u = \hat{u}$는 $\mathsf{R}$에서 값을 갖는다. $\mathsf{R}$가 유계이면 같은 (2)에 의해 $T^* = \infty$이다.

**2의 증명.** (나)의 해는 $\mathbb{R}^n$에서 처음 값이 $u_0^\sharp$인 해의 제한이고 $u_0^\sharp$의 값은 $u_0$의 값이므로 (1)에서 나온다.

(다)에서 $0 \in \mathsf{R}$라 하자. 곧 $\alpha_i \le 0 \le \beta_i$이다. $\hat{u}$를 반응항이 $\hat{f}$인 디리클레 문제의 최대 해라 하고 $0 < T < \hat{T}$, $[0, T]$에서 $|\hat{f}(\hat{u})| \le A$라 하자. $\beta_i < \infty$, $0 < \tau < T$라 하자. $u_{0,i} \le \beta_i$이고 $\beta_i \ge 0$이므로 디리클레 문제의 (1)에 의해
$$
\begin{aligned}
\hat{u}_i(\cdot, \tau) &\le \mathsf{H}^\Omega_{d_i\tau}u_{0,i} + A\tau \\
&\le \beta_i + A\tau
\end{aligned}
$$
이다. $\Omega \times (\tau, T]$에서 $\hat{u}_i > \beta_i + A\tau$인 점 전체를 $G$라 하자. $G$에서 $\hat{u}_i$는 앞에서처럼 고전적인 아랫해이고, $\overline{G} - G$의 점에서는 $t = \tau$이거나 $x \in \partial\Omega$이거나 $\hat{u}_i \le \beta_i + A\tau$이므로 어느 경우에나 $\hat{u}_i \le \beta_i + A\tau$이다. 비교 원리의 (4)를 상수 $\beta_i + A\tau$에 쓰면 $G = \emptyset$이다. $\tau \to 0$으로 보내면 $\hat{u}_i \le \beta_i$이다. $\alpha_i$ 쪽은 부호를 바꾼다. 나머지는 (1)의 증명에서 인용한 것을 디리클레 문제의 (2), (3)으로 바꾼 것이다.

**3의 증명.** 모든 $i$에서 $\alpha_i = 0$, $\beta_i = \infty$인 $\mathsf{R}$에 (1)과 (2)를 쓴다. 이때의 조건이 준양성이고 $0 \in \mathsf{R}$이다.

**4의 증명.** $y \in \mathsf{R}$, $y_i = \alpha_i$, $f_i(y) < 0$이라 하자. 처음 값이 상수 $y$인 (가)의 해 $u$는 적분방정식의 해의 (5)의 (i)에 의해 모든 평행이동으로 변하지 않으므로 $u(x, t) = Y(t)$이고, 적분방정식은
$$
Y(t) = y + \int_0^t f(Y(s))\,ds
$$
가 된다. $Y_i$의 $0$에서의 오른쪽 미분계수는 $f_i(y) < 0$이므로 작은 $t > 0$에서 $Y_i(t) < \alpha_i$이다. (나)의 해는 이것의 제한이다. $y_i = \beta_i$, $f_i(y) > 0$인 경우에는 $Y_i(t) > \beta_i$이다. 마지막 문장은 (1), (2)와 합친 것이다.

**5의 증명.** (i) $u = 0$이면 $f_1 = 0$, $v = 0$이면 $f_2 = 0$이다. $u = K_1 \ge 1$, $v \ge 0$이면 $f_1 = K_1(1 - K_1 - av) \le 0$이고, $v = K_2 \ge 1$, $u \ge 0$이면 $f_2 = \rho K_2(1 - K_2 - bu) \le 0$이다.

(ii) $v = \frac{A}{\gamma}$, $u \le A$이면 $f_2 = \varepsilon(u - A) \le 0$이고, $v = -\frac{A}{\gamma}$, $u \ge -A$이면 $f_2 = \varepsilon(u + A) \ge 0$이다. $u = A$, $v \ge -\frac{A}{\gamma}$이면
$$
\begin{aligned}
f_1 &\le A(1 - A)(A - a) + \frac{A}{\gamma} \\
&= -A\Bigl((A - 1)(A - a) - \frac{1}{\gamma}\Bigr) \le 0
\end{aligned}
$$
이다. $u = -A$, $v \le \frac{A}{\gamma}$이면
$$
\begin{aligned}
f_1 &\ge A(1 + A)(A + a) - \frac{A}{\gamma} \\
&\ge A\Bigl((A - 1)(A - a) - \frac{1}{\gamma}\Bigr) \ge 0
\end{aligned}
$$
이다. $A \ge 1 + \frac{1}{\sqrt{\gamma}}$이면 $A - a > A - 1 \ge \frac{1}{\sqrt{\gamma}}$이므로 조건이 성립한다.

처음 값이 유계이면 그 값을 모두 담는 큰 $K_1$, $K_2$나 큰 $A$를 잡을 수 있으므로 (1)과 (2)에서 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[방정식이 하나일 때]
$m = 1$, $f(s) = s(1 - s)$이면 $0$과 $1$이 모두 $f$의 영점이므로 $[0, 1]$은 지켜집니다. $K \ge 1$이면 $f(K) \le 0$이므로 $[0, K]$도 지켜집니다. 그래서 $0 \le u_0 \le 3$인 해는 모든 시각에 있고 $0 \le u \le 3$입니다. $[-1, 1]$은 지켜지지 않습니다. $f(-1) = -2 < 0$이기 때문입니다. 처음 값이 상수 $-1$인 해는 내려갑니다.
:::

:::example[피츠휴–나구모 모형의 상자]
$a = \frac{1}{4}$, $\gamma = 4$라 합시다. $A = 1 + \frac{1}{2} = \frac{3}{2}$이면 $(A - 1)(A - a) = \frac{1}{2} \cdot \frac{5}{4} = \frac{5}{8} \ge \frac{1}{4}$이므로 $|u| \le \frac{3}{2}$, $|v| \le \frac{3}{8}$인 직사각형은 지켜집니다. 이 모형의 반응항은 준양성이 아니므로 $u \ge 0$은 지켜지지 않습니다. $u = 0$이고 $v > 0$이면 $f_1 = -v < 0$입니다. 음이 아님이 깨져도 큰 직사각형은 지켜질 수 있습니다.
:::

:::counterexample[직사각형이 아닌 볼록집합은 나갈 수 있다]
$m = 2$, $f = 0$이고 $K = \{(y_1, y_2) : y_1 = y_2,\ |y_1| \le 1\}$이라 합시다. $K$는 볼록한 선분입니다. $n = 1$이고 $u_0(x) = (\cos x, \cos x)$이면 해는
$$
u(x, t) = (e^{-d_1t}\cos x,\ e^{-d_2t}\cos x)
$$
입니다. $d_1 = d_2$이면 언제나 $K$에 있지만, $d_1 \ne d_2$이면 $t > 0$이고 $\cos x \ne 0$인 모든 곳에서 $K$를 벗어납니다. 반응이 전혀 없어도 그렇습니다. 두 성분이 모두 $[-1, 1]$에 드는 것, 곧 직사각형은 지켜집니다.
:::

## 확인 질문

:::check[(다)에서 $0 \in \mathsf{R}$라는 가정을 빼면 무엇이 깨집니까?]
경계의 값이 $0$이므로 $0 \notin \mathsf{R}$이면 경계의 점에서 해는 이미 $\mathsf{R}$ 밖에 있고, 경계 가까이의 안쪽 점에서도 연속성 때문에 그렇습니다. 예를 들어 $m = 1$, $f = 0$, $\mathsf{R} = [1, 2]$이면 $f$는 면에서 바깥을 향하지 않지만 $u_0 = 1$인 해는 벽 가까이에서 $0$으로 떨어집니다.
:::

:::check[$f$가 $\mathsf{R}$에서만 정해져 있고 거기서 국소 립시츠이면 이 항목을 쓸 수 있습니까?]
쓸 수 있습니다. $\pi$로 잘라 낸 $f(\pi(y))$는 $\mathbb{R}^m$ 전체에서 국소 립시츠이고 $\mathsf{R}$에서 $f$와 같습니다. 면에서의 조건은 $\mathsf{R}$의 점에서만 묻는 것이므로 그대로이고, 해는 $\mathsf{R}$를 나가지 않으므로 밖에서 어떻게 늘렸는지는 해에 나타나지 않습니다.
:::
