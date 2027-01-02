---
title: 슈뢰딩거 방정식의 대칭
title_en: Symmetries of the Schrödinger Equation
aliases: [갈릴레이 변환, 갈릴레이 대칭, 시간 반전, 게이지 변환, 움직이는 좌표계의 슈뢰딩거 방정식, Galilean transformation, Galilean invariance, time reversal, gauge transformation, accelerated frame]
kind: proposition
field: partial-differential-equations
msc: ["35Q41", "81R05"]
level: grad
summary: 슈뢰딩거 방정식의 해를 해로 보내는 평행이동, 회전, 크기 바꾸기, 갈릴레이 변환, 시간 반전, 게이지 변환을 모은다. 가속하는 좌표계로 옮기면 위상이 곱해지고 퍼텐셜에 자리에 대하여 일차인 항이 더해진다는 공식을 증명하고, 다른 변환을 그 특수한 경우로 얻는다.
requires: [schrodinger-equation-and-probability-current, complex-valued-integrals-over-open-sets, orthogonal-matrix, linear-change-of-variables-in-pde, harmonic-function-in-rn, chain-rule-along-a-curve, continuously-differentiable-map, derivative-of-complex-exponential, continuously-differentiable, standard-inner-product, interval, heat-equation-in-n-variables]
proof: full
sources:
  - ref: cohen-lecture-notes-in-quantum-mechanics
    loc: "[8.4] 절, 식 (8.19)–(8.20), p. 44; [9.3] 절, 식 (9.13)–(9.15), p. 47; [17.2]–[17.4] 절, pp. 90–91; [17.6]–[17.7] 절, pp. 92–94"
    checked: original
    note: "출처는 평행이동, 게이지 변환, 일정한 속도로 움직이는 좌표계로의 변환, 시간 반전을 해밀토니언의 변환으로 적는다. 이 항목은 그것을 해에서 해로 가는 공식으로 바꾸어 적었다. 확인 질문 '퍼텐셜에 상수 3을 더하면 확률밀도는 어떻게 바뀌는가?'는 식 (8.20)과 같은 대상이다. 속도가 시각에 따라 변하는 좌표계의 공식 (6)과 모든 증명은 이 사이트에서 썼다."
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "3.6.1절, Example 130 (1)–(2) (p. 79); 3.6.4절, Remark 148 (d) (p. 87)"
    checked: original
    note: "3차원의 등거리변환이 파동함수에 유니터리 작용소로 작용한다는 것, 시간 반전이 켤레로 주어지고 시간 t 의 변화를 시간 −t 의 변화로 바꾼다는 것이 있다. 각각 (1)과 (4)에 해당한다."
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "1절, 크기 바꾸기 (p. 2)"
    checked: original
    note: "출처는 세제곱 항이 있는 방정식의 해 u 에서 λu(λx, λ²t) 도 해라고 적는다. (3)에서 λ 를 1/λ 로 바꾸면 변수의 꼴이 같다. 앞에 곱한 λ 는 세제곱 항을 맞추는 것이고, 선형인 여기서는 (1)의 상수배로 곱할 수 있다."
  - ref: mennemann-juengel-pml-and-transparent-boundaries
    loc: "2.2 Wave packets, 조화진동자의 결맞는 상태의 식 (p. 13)"
    checked: original
    note: "예시 '흔들리는 조화진동자의 바닥상태'에서 n = 1 인 경우와 같은 해를 수치 계산의 기준으로 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
해, 퍼텐셜, 확률흐름 $\mathfrak{j}_u$, 점 $(x, t)$와 $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$은 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식과 확률흐름]]의 것이고, $\langle \cdot, \cdot \rangle$는 [[standard-inner-product|표준내적]]이다. $G \subseteq \mathbb{R}^{n+1}$은 열린집합이고 $V : G \to \mathbb{C}$는 함수이며, $u : G \to \mathbb{C}$는 $G$에서
$$
i\partial_tu = -\frac12\operatorname{lap} u + Vu
$$
의 해이다. 아래의 함수 $w$는 $u$의 변수 자리에 들어가는 점이 $G$에 드는 $(x, t)$ 전체의 열린집합에서 정해지고, 거기서 주어진 퍼텐셜의 슈뢰딩거 방정식의 해이다.

1. (**평행이동, 회전, 상수배**) $P$가 $n \times n$ [[orthogonal-matrix|직교행렬]]이고 $a \in \mathbb{R}^n$, $b \in \mathbb{R}$, $c \in \mathbb{C}$이면 $w(x, t) = c\,u(Px + a, t + b)$의 퍼텐셜은 $V(Px + a, t + b)$이다.
2. (**갈릴레이 변환**) $v \in \mathbb{R}^n$이면
   $$
   \begin{aligned}
   &w(x, t) \\
   &\ = e^{i(\langle v, x \rangle - \lVert v \rVert^2t/2)}\,u(x - vt, t)
   \end{aligned}
   $$
   의 퍼텐셜은 $V(x - vt, t)$이다. 특히 $u$가 자유 슈뢰딩거 방정식의 해이면 $w$도 그렇다. 또
   $$
   \begin{aligned}
   |w(x, t)|^2 &= |u(x - vt, t)|^2, \\
   \mathfrak{j}_w(x, t) &= \mathfrak{j}_u(x - vt, t) \\
   &\quad + |u(x - vt, t)|^2\,v
   \end{aligned}
   $$
   이다.
3. (**크기 바꾸기**) $\lambda > 0$이면 $w(x, t) = u(x/\lambda, t/\lambda^2)$의 퍼텐셜은 $\lambda^{-2}V(x/\lambda, t/\lambda^2)$이다.
4. (**시간 반전**) $w(x, t) = \overline{u(x, -t)}$의 퍼텐셜은 $\overline{V(x, -t)}$이다. 특히 $V$가 실수값이고 $t$에 따라 변하지 않으면 $w$의 퍼텐셜은 $V$이다. 이때 $\mathfrak{j}_w(x, t) = -\mathfrak{j}_u(x, -t)$이다.
5. (**게이지 변환**) $I$가 열린구간이고 $G \subseteq \mathbb{R}^n \times I$이며 $\theta : I \to \mathbb{R}$가 [[continuously-differentiable|연속미분가능]]하면 $w(x, t) = e^{-i\theta(t)}u(x, t)$의 퍼텐셜은 $V(x, t) + \theta'(t)$이다.
6. (**가속하는 좌표계**) $I$가 열린구간이고 $G \subseteq \mathbb{R}^n \times I$라 하자. $q : I \to \mathbb{R}^n$의 성분이 두 번 연속미분가능하고 $\theta : I \to \mathbb{R}$가 연속미분가능하면
   $$
   \begin{aligned}
   &w(x, t) \\
   &\ = e^{i(\langle q'(t), x \rangle - \theta(t))}\,u(x - q(t), t)
   \end{aligned}
   $$
   의 퍼텐셜은
   $$
   \begin{aligned}
   &V(x - q(t), t) - \langle q''(t), x \rangle \\
   &\quad + \theta'(t) - \frac12\lVert q'(t) \rVert^2
   \end{aligned}
   $$
   이다. 따라서 $\theta' = \frac12\lVert q' \rVert^2$이면 퍼텐셜은 $V(x - q(t), t) - \langle q''(t), x \rangle$이다.
:::

:::english
Solutions, potentials, the probability current $\mathfrak{j}_u$, the points $(x, t)$ and $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$ are those of the entry on the Schrödinger equation, and $\langle \cdot, \cdot \rangle$ is the standard inner product. Let $G \subseteq \mathbb{R}^{n+1}$ be open, let $V : G \to \mathbb{C}$ be a function and let $u : G \to \mathbb{C}$ be a solution on $G$ of
$$
i\partial_tu = -\frac12\operatorname{lap} u + Vu .
$$
Each function $w$ below is defined on the open set of all $(x, t)$ for which the point substituted into $u$ lies in $G$, and there it is a solution of the Schrödinger equation with the stated potential.

1. (Translations, rotations, constant multiples) If $P$ is an orthogonal $n \times n$ matrix, $a \in \mathbb{R}^n$, $b \in \mathbb{R}$ and $c \in \mathbb{C}$, then $w(x, t) = c\,u(Px + a, t + b)$ has potential $V(Px + a, t + b)$.
2. (Galilean transformations) If $v \in \mathbb{R}^n$, then
   $$
   \begin{aligned}
   &w(x, t) \\
   &\ = e^{i(\langle v, x \rangle - \lVert v \rVert^2t/2)}\,u(x - vt, t)
   \end{aligned}
   $$
   has potential $V(x - vt, t)$. In particular, if $u$ solves the free Schrödinger equation, so does $w$. Moreover $|w(x, t)|^2 = |u(x - vt, t)|^2$ and $\mathfrak{j}_w(x, t) = \mathfrak{j}_u(x - vt, t) + |u(x - vt, t)|^2\,v$.
3. (Scaling) If $\lambda > 0$, then $w(x, t) = u(x/\lambda, t/\lambda^2)$ has potential $\lambda^{-2}V(x/\lambda, t/\lambda^2)$.
4. (Time reversal) The function $w(x, t) = \overline{u(x, -t)}$ has potential $\overline{V(x, -t)}$. In particular, if $V$ is real-valued and does not depend on $t$, then $w$ has potential $V$. Here $\mathfrak{j}_w(x, t) = -\mathfrak{j}_u(x, -t)$.
5. (Gauge transformations) If $I$ is an open interval, $G \subseteq \mathbb{R}^n \times I$ and $\theta : I \to \mathbb{R}$ is continuously differentiable, then $w(x, t) = e^{-i\theta(t)}u(x, t)$ has potential $V(x, t) + \theta'(t)$.
6. (Accelerated frames) Let $I$ be an open interval and $G \subseteq \mathbb{R}^n \times I$. If the components of $q : I \to \mathbb{R}^n$ are twice continuously differentiable and $\theta : I \to \mathbb{R}$ is continuously differentiable, then
   $$
   \begin{aligned}
   &w(x, t) \\
   &\ = e^{i(\langle q'(t), x \rangle - \theta(t))}\,u(x - q(t), t)
   \end{aligned}
   $$
   has potential
   $$
   \begin{aligned}
   &V(x - q(t), t) - \langle q''(t), x \rangle \\
   &\quad + \theta'(t) - \frac12\lVert q'(t) \rVert^2 .
   \end{aligned}
   $$
   Hence, if $\theta' = \frac12\lVert q' \rVert^2$, the potential is $V(x - q(t), t) - \langle q''(t), x \rangle$.
:::

## 직관

일정한 속도 $v$로 가는 기차에서 본 입자의 운동량은 땅에서 본 것과 $v$만큼 다릅니다. 파동함수에서 운동량은 위상이 자리에 따라 도는 빠르기이므로, 속도를 더하려면 그래프를 밀기만 해서는 안 되고 $e^{i\langle v, x \rangle}$를 곱해 위상을 더 돌려야 합니다. 함께 붙는 $e^{-i\lVert v \rVert^2t/2}$은 늘어난 운동에너지의 몫입니다.

(6)은 가속하는 좌표계에서 생기는 관성력을 말합니다. 힘이 $F$인 고른 장의 퍼텐셜은 $-\langle F, x \rangle$이므로, $q''$을 더한 좌표계에서는 힘 $q''$이 고르게 작용하는 것처럼 보입니다. 거꾸로 고른 힘을 받는 입자의 방정식은 알맞게 가속하는 좌표계로 옮기면 자유 입자의 방정식이 됩니다. 떨어지는 승강기 안에서는 무게를 느끼지 못한다는 것과 같은 이야기입니다.

열방정식과 견주면 시간 반전이 눈에 띕니다. [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]에서는 $t$를 $-t$로 바꾸면 다른 방정식이 되었지만, 여기서는 켤레를 함께 취하면 제자리로 돌아옵니다. 처음 상태에서 나중 상태를 구할 수 있으면 나중 상태에서 처음 상태도 똑같이 구할 수 있습니다.

대칭은 이미 푼 해에서 새 해를 얻는 가장 싼 방법입니다. 쓸 수 있는지는 퍼텐셜이 정합니다. 퍼텐셜이 있으면 갈릴레이 변환은 퍼텐셜까지 함께 옮기므로, 멈춰 있는 퍼텐셜에서 푼 해는 움직이는 퍼텐셜의 해가 됩니다.

## 증명

:::idea
(6)을 직접 미분해 증명한다. (2)와 (5)는 $q$와 $\theta$를 특별하게 고른 경우이다. (1), (3), (4)는 일차 변수 바꾸기이다.
:::

:::hint
$w = e^{i\alpha}U$이고 $\alpha(x, t) = \langle q'(t), x \rangle - \theta(t)$, $U(x, t) = u(x - q(t), t)$로 두고 $\operatorname{lap} w$를 구하라. $\operatorname{grad}\alpha$는 $x$에 따라 변하지 않는다.
:::

:::proof
**6의 증명.** $\alpha$와 $U$는 힌트의 것이라 하자. $(x, t)$를 $(x - q(t), t)$로 보내는 사상은 연속이므로 정의역은 열린집합이다. $u$의 일계 편도함수가 모두 연속이므로 $u$의 실수부와 허수부는 [[continuously-differentiable-map|연속미분가능]]하고, $t$만 움직일 때 [[chain-rule-along-a-curve|곡선을 따라 미분하는 연쇄법칙]]을 쓸 수 있다. 점 $(x - q(t), t)$에서의 $u$의 미분을 $(\partial_ju)$처럼 괄호로 나타내면
$$
\begin{aligned}
\partial_jU &= (\partial_ju), \quad \operatorname{lap} U = (\operatorname{lap} u), \\
\partial_tU &= (\partial_tu) - \sum_{j=1}^{n}q_j'\,(\partial_ju)
\end{aligned}
$$
이고 모두 연속이다. $\partial_j\alpha = q_j'(t)$, $\partial_t\alpha = \langle q''(t), x \rangle - \theta'(t)$이므로
$$
\begin{aligned}
\partial_jw &= e^{i\alpha}(iq_j'U + \partial_jU), \\
\operatorname{lap} w &= e^{i\alpha}\Bigl(-\lVert q' \rVert^2U \\
&\qquad + 2i\sum_{j=1}^{n}q_j'\,\partial_jU + \operatorname{lap} U\Bigr), \\
i\partial_tw &= e^{i\alpha}\Bigl(-(\partial_t\alpha)U + i(\partial_tu) \\
&\qquad - i\sum_{j=1}^{n}q_j'\,\partial_jU\Bigr)
\end{aligned}
$$
이다. $i\partial_tw + \frac12\operatorname{lap} w$에서 $\partial_jU$가 든 항은 지워지고, $i(\partial_tu) + \frac12(\operatorname{lap} u) = V(x - q, t)\,U$이므로
$$
\begin{aligned}
&i\partial_tw + \frac12\operatorname{lap} w \\
&\ = \Bigl(V(x - q, t) - \langle q'', x \rangle \\
&\qquad + \theta' - \frac12\lVert q' \rVert^2\Bigr)w
\end{aligned}
$$
이다. $w$의 이계까지의 $x$-편도함수와 $\partial_tw$는 위의 식에서 연속이다.

**2의 증명.** (6)에서 $q(t) = vt$, $\theta(t) = \frac12\lVert v \rVert^2t$로 둔다. $G$가 $\mathbb{R}^n \times \mathbb{R}$의 부분집합이므로 $I = \mathbb{R}$이면 된다. $|e^{i\alpha}| = 1$이고
$$
\overline{w}\,\partial_jw = \overline{U}(iv_jU + \partial_jU)
$$
이므로 허수부를 취하면 확률흐름의 식을 얻는다.

**5의 증명.** (6)에서 $q = 0$으로 둔다.

**1의 증명.** $c$를 곱하는 것은 방정식이 선형이므로 분명하다. 시각을 $b$만큼 옮기는 것은 일차 변수 바꾸기이다. $t$를 고정하고 실수부와 허수부에 [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (1)을 쓰면 $w$의 $x$-편도함수는 $u$의 편도함수를 $(Px + a, t + b)$에서 잡은 것의 일차결합이어서 연속이고, [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)에 의해 $\operatorname{lap} w(x, t) = c(\operatorname{lap} u)(Px + a, t + b)$이다. $u$의 방정식을 그 점에서 쓴다.

**3의 증명.** $\partial_tw = \lambda^{-2}(\partial_tu)$, $\operatorname{lap} w = \lambda^{-2}(\operatorname{lap} u)$이다. 괄호는 점 $(x/\lambda, t/\lambda^2)$에서의 값이다. $u$의 방정식에 $\lambda^{-2}$을 곱한다.

**4의 증명.** $u$의 방정식을 점 $(x, -t)$에서 쓰고 켤레를 취하면
$$
\begin{aligned}
&-i\,\overline{(\partial_tu)(x, -t)} \\
&\ = -\frac12\,\overline{(\operatorname{lap} u)(x, -t)} \\
&\qquad + \overline{V(x, -t)}\,w(x, t)
\end{aligned}
$$
이다. $\partial_tw(x, t) = -\overline{(\partial_tu)(x, -t)}$이므로 왼쪽은 $i\partial_tw$이고, $\operatorname{lap} w(x, t) = \overline{(\operatorname{lap} u)(x, -t)}$이다. $\overline{w}\,\partial_jw$는 $\overline{u}\,\partial_ju$의 $(x, -t)$에서의 값의 켤레이므로 허수부의 부호가 바뀐다.
:::

## 예시와 반례

:::example[자유낙하하는 좌표계]
$F \in \mathbb{R}^n$이고 $u$가 자유 슈뢰딩거 방정식의 해라 합시다. (6)에서 $q(t) = \frac12Ft^2$, $\theta(t) = \frac16\lVert F \rVert^2t^3$으로 두면 $\theta' = \frac12\lVert Ft \rVert^2$이고 $q'' = F$이므로
$$
\begin{aligned}
&w(x, t) \\
&\ = e^{i(t\langle F, x \rangle - \lVert F \rVert^2t^3/6)}\,u\Bigl(x - \frac12Ft^2, t\Bigr)
\end{aligned}
$$
는 퍼텐셜이 $-\langle F, x \rangle$인 방정식의 해이고 $w(x, 0) = u(x, 0)$입니다. 고른 힘의 문제가 자유 입자의 문제로 바뀌었습니다. 확률밀도는 자유 입자의 것을 고전 입자의 낙하 거리 $\frac12Ft^2$만큼 민 것입니다.
:::

:::example[흔들리는 조화진동자의 바닥상태]
$V(x) = \frac12\lVert x \rVert^2$이고 $\varphi(x) = e^{-\lVert x \rVert^2/2}$이라 합시다. $\operatorname{lap}\varphi = (\lVert x \rVert^2 - n)\varphi$이므로 $-\frac12\operatorname{lap}\varphi + V\varphi = \frac n2\varphi$이고 $u = e^{-int/2}\varphi$는 정상상태입니다. $a \in \mathbb{R}^n$을 고르고 $q(t) = a\cos t$로 두면 $q'' = -q$이므로
$$
\begin{aligned}
&\frac12\lVert x - q \rVert^2 - \langle q'', x \rangle \\
&\quad = \frac12\lVert x \rVert^2 + \frac12\lVert q \rVert^2
\end{aligned}
$$
입니다. $\theta' = \frac12\lVert q' \rVert^2 - \frac12\lVert q \rVert^2 = -\frac12\lVert a \rVert^2\cos 2t$, 곧 $\theta = -\frac14\lVert a \rVert^2\sin 2t$로 고르면 (6)의 퍼텐셜은 다시 $\frac12\lVert x \rVert^2$입니다. 얻은 해의 확률밀도는 $e^{-\lVert x - a\cos t \rVert^2}$입니다. 모양이 퍼지지 않은 채 고전 진동자처럼 $a\cos t$를 따라 흔들립니다.
:::

:::counterexample[위상 없이 밀기만 한 함수]
$u = e^{ipx - ip^2t/2}$은 $n = 1$인 자유 슈뢰딩거 방정식의 해입니다. $v \ne 0$이고 위상을 곱하지 않은 $w(x, t) = u(x - vt, t) = e^{ipx - i(p^2/2 + pv)t}$은 $i\partial_tw = (\frac{p^2}{2} + pv)w$와 $-\frac12\partial_1\partial_1w = \frac{p^2}{2}w$를 만족하므로 $p \ne 0$이면 해가 아닙니다. 속력이 정해진 파동방정식과 달리 여기서는 움직이는 관찰자도 같은 꼴의 방정식을 보지만, 그러려면 (2)의 위상을 곱해야 합니다.
:::

:::counterexample[흡수가 있으면 시간을 되돌릴 수 없다]
$V = -i\gamma$이고 $\gamma > 0$이면 $u = e^{-\gamma t}$은 해입니다. 그러나 $\overline{u(x, -t)} = e^{\gamma t}$의 퍼텐셜은 (4)에 의해 $\overline{V} = i\gamma$이고, $i\partial_te^{\gamma t} = i\gamma e^{\gamma t} \ne -i\gamma e^{\gamma t}$이므로 같은 방정식의 해가 아닙니다. 시간 반전으로 같은 방정식에 돌아오려면 $V$가 실수값이어야 합니다.
:::

## 확인 질문

:::check[퍼텐셜에 상수 3을 더하면 확률밀도는 어떻게 바뀌는가?]
바뀌지 않습니다. (5)에서 $\theta(t) = 3t$로 두면 새 방정식의 해는 $e^{-3it}u$이고 처음값은 같습니다. 절댓값의 제곱은 $|u|^2$ 그대로입니다. 에너지의 기준을 어디로 잡든 확률은 같습니다.
:::

:::check[폭이 1인 처음 상태가 시각 1에 두 배로 퍼지는 자유 입자가 있다. 처음 상태를 세 배로 늘이면 언제 두 배로 퍼지는가?]
시각 $9$입니다. (3)에서 $\lambda = 3$으로 두면 $u(x/3, t/9)$가 늘인 처음 상태의 해이고, 이것의 모양은 $u$의 시각 $t/9$의 모양을 세 배로 늘인 것입니다. 좁은 상태일수록 빨리 퍼집니다.
:::
