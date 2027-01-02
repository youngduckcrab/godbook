---
title: 𝐋² 에서의 불확정성 부등식
title_en: The Uncertainty Inequality in 𝐋²
aliases: [𝐋² 불확정성 부등식, 위치와 운동량의 불확정성, 정준 교환 관계의 적분 꼴, 자유 입자의 분산의 시간 변화, uncertainty principle in L2, Heisenberg inequality in L2, spreading law]
kind: theorem
field: partial-differential-equations
msc: ["35Q41", "81S07", "42B10"]
level: grad
summary: 위치와 운동량의 몫이 모두 제곱적분가능한 상태에서 위치의 흩어짐과 운동량의 흩어짐의 곱은 1/2 이상이라는 부등식을 여러 변수에서 증명한다. 같은 항등식에서 자유 입자의 평균이 등속으로 움직이고 분산이 시간의 이차식으로 변한다는 법칙도 얻는다.
requires: [free-schrodinger-equation, unitary-groups-and-their-generators, complex-l2-and-sobolev-spaces, multiplication-by-unbounded-functions-in-l2, fourier-transform-on-l2-of-rn, change-of-variables-in-l2, hilbert-space, heisenberg-uncertainty-principle]
proof: full
sources:
  - ref: komech-lectures-on-quantum-mechanics
    loc: "7.2 절의 불확정성 원리, p. 56"
    checked: original
    note: "출처는 위치와 운동량의 편차를 정하고 그 곱이 플랑크 상수의 크기라고만 적는다. 이 항목의 분산은 그 편차의 제곱이다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "문제 5.3, 식 (128)–(136), pp. 106–108"
    checked: original
    note: "출처는 조화진동자의 고유함수에서 분산의 곱이 플랑크 상수의 제곱의 1/4 이상임을 계산한다. 부등식의 상수를 견주었다."
  - ref: laugesen-harmonic-analysis
    loc: "24장 Uncertainty principles, Theorem 24.4 (p.144), Example 24.5 와 식 (24.2) (p.145), Remark 24.6 의 1번–3번 (pp.145–146)"
    checked: original
    note: "출처는 두 작용소의 교환자에 대한 부등식을 정의역을 밝혀 증명하고, 위치와 운동량의 작용소에 써서 L²(ℝ) 의 불확정성 부등식을 얻는다. n = 1 인 (1)에 해당한다. Remark 24.6 은 등호가 가우스 함수일 때만 성립한다는 것, 부분적분으로 하는 증명, 여러 변수로 넓어진다는 것을 적는다. 시간에 따른 분산의 법칙 (3)과 이 항목의 증명은 이 사이트에서 썼다."
  - ref: moretti-foundations-of-quantum-mechanics
    loc: "1.5절, 식 (21), (22)와 Exercise 14 (p.16)"
    checked: original
    note: "급감소함수에서 위치와 운동량의 교환 관계를 적고, 그것과 코시–슈바르츠 부등식으로 불확정성 부등식을 증명한다. 급감소함수에서의 (1)이고, 내적의 허수부를 쓰는 길이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $j, k \in \{1, \dots, n\}$이다. $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$와 $\mathsf{D}_ju$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]], 좌표 $x_j$나 $\lVert x \rVert$를 곱한 $x_ju$, $\lVert x \rVert u$가 $\mathbf{L}^2$에 있다는 말은 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]], $U_0$은 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 것이다. $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$이다. $\mathsf{D}_ju$가 있으면
$$
P_ju = -i\mathsf{D}_ju
$$
로 쓴다.

**평균과 분산.** $\lVert u \rVert = 1$이고 $x_ju$가 $\mathbf{L}^2$에 있으며 $\mathsf{D}_ju$가 있다고 하자.
$$
\begin{gathered}
\overline{x}_j = \langle x_ju, u \rangle, \quad \overline{p}_j = \langle P_ju, u \rangle, \\
\mathsf{V}_x = \lVert x_ju - \overline{x}_ju \rVert^2, \\
\mathsf{V}_p = \lVert P_ju - \overline{p}_ju \rVert^2, \\
\mathsf{C} = \operatorname{Re}\langle x_ju - \overline{x}_ju, P_ju - \overline{p}_ju \rangle
\end{gathered}
$$
로 둔다. $\overline{x}_j$와 $\overline{p}_j$는 평균이고 켤레가 아니다. 둘은 실수이다.

다음이 성립한다.

1. (**불확정성 부등식**) $x_ju$가 $\mathbf{L}^2$에 있고 $\mathsf{D}_ju$가 있으면, 모든 $a, b \in \mathbb{R}$에서
   $$
   \lVert x_ju - au \rVert\,\lVert P_ju - bu \rVert \ge \frac12\lVert u \rVert^2
   $$
   이다. 특히 $\lVert u \rVert = 1$이면 $\mathsf{V}_x\mathsf{V}_p \ge \frac14$이다.
2. (**교환 관계**) $x_ku$가 $\mathbf{L}^2$에 있고 $\mathsf{D}_ju$가 있으면
   $$
   \begin{aligned}
   &2\operatorname{Re}\langle x_ku, \mathsf{D}_ju \rangle \\
   &\quad = \begin{cases} -\lVert u \rVert^2 & (j = k), \\ 0 & (j \ne k) \end{cases}
   \end{aligned}
   $$
   이고 $\operatorname{Re}\langle u, \mathsf{D}_ju \rangle = 0$이다.
3. (**자유 입자의 퍼짐**) $x_ju$가 $\mathbf{L}^2$에 있고 $\mathsf{D}_ju$가 있으면, 모든 $t \in \mathbb{R}$에서 $x_jU_0(t)u$가 $\mathbf{L}^2$에 있고
   $$
   x_jU_0(t)u = U_0(t)(x_ju + tP_ju)
   $$
   이다. $\lVert u \rVert = 1$이면 $U_0(t)u$의 $x_j$의 평균은 $\overline{x}_j + t\,\overline{p}_j$이고 분산은
   $$
   \mathsf{V}_x + 2t\,\mathsf{C} + t^2\,\mathsf{V}_p
   $$
   이며, $P_j$의 평균과 분산은 $t$에 따라 변하지 않는다. 또 $\mathsf{V}_x\mathsf{V}_p \ge \frac14 + \mathsf{C}^2$이다.
4. (**여러 변수**) $u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$이고 $\lVert x \rVert u$가 $\mathbf{L}^2$에 있으면
   $$
   \bigl\lVert \lVert x \rVert u \bigr\rVert\,\lVert \mathsf{D}u \rVert \ge \frac n2\lVert u \rVert^2
   $$
   이다. 여기서 $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$이다.
:::

:::english
Let $n$ be a natural number and $j, k \in \{1, \dots, n\}$. The space $\mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$ and $\mathsf{D}_ju$, the statement that $x_ju$ or $\lVert x \rVert u$ is in $\mathbf{L}^2$, and the group $U_0$ are those of their entries. Let $u \in \mathbf{L}^2(\mathbb{R}^n; \mathbb{C})$. If $\mathsf{D}_ju$ exists we write $P_ju = -i\mathsf{D}_ju$.

**Means and variances.** Let $\lVert u \rVert = 1$, let $x_ju$ be in $\mathbf{L}^2$ and let $\mathsf{D}_ju$ exist. Put
$$
\begin{gathered}
\overline{x}_j = \langle x_ju, u \rangle, \quad \overline{p}_j = \langle P_ju, u \rangle, \\
\mathsf{V}_x = \lVert x_ju - \overline{x}_ju \rVert^2, \\
\mathsf{V}_p = \lVert P_ju - \overline{p}_ju \rVert^2, \\
\mathsf{C} = \operatorname{Re}\langle x_ju - \overline{x}_ju, P_ju - \overline{p}_ju \rangle .
\end{gathered}
$$
Here $\overline{x}_j$ and $\overline{p}_j$ are means, not conjugates, and both are real.

The following hold.

1. (The uncertainty inequality) If $x_ju$ is in $\mathbf{L}^2$ and $\mathsf{D}_ju$ exists, then for all $a, b \in \mathbb{R}$
   $$
   \lVert x_ju - au \rVert\,\lVert P_ju - bu \rVert \ge \frac12\lVert u \rVert^2 .
   $$
   In particular $\mathsf{V}_x\mathsf{V}_p \ge \frac14$ if $\lVert u \rVert = 1$.
2. (The commutation relation) If $x_ku$ is in $\mathbf{L}^2$ and $\mathsf{D}_ju$ exists, then $2\operatorname{Re}\langle x_ku, \mathsf{D}_ju \rangle$ equals $-\lVert u \rVert^2$ for $j = k$ and $0$ for $j \ne k$, and $\operatorname{Re}\langle u, \mathsf{D}_ju \rangle = 0$.
3. (Spreading of a free particle) If $x_ju$ is in $\mathbf{L}^2$ and $\mathsf{D}_ju$ exists, then for all $t \in \mathbb{R}$ the product $x_jU_0(t)u$ is in $\mathbf{L}^2$ and
   $$
   x_jU_0(t)u = U_0(t)(x_ju + tP_ju).
   $$
   If $\lVert u \rVert = 1$, the mean of $x_j$ in $U_0(t)u$ is $\overline{x}_j + t\,\overline{p}_j$ and its variance is
   $$
   \mathsf{V}_x + 2t\,\mathsf{C} + t^2\,\mathsf{V}_p ,
   $$
   while the mean and the variance of $P_j$ do not depend on $t$. Moreover $\mathsf{V}_x\mathsf{V}_p \ge \frac14 + \mathsf{C}^2$.
4. (Several variables) If $u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$ and $\lVert x \rVert u$ is in $\mathbf{L}^2$, then
   $$
   \bigl\lVert \lVert x \rVert u \bigr\rVert\,\lVert \mathsf{D}u \rVert \ge \frac n2\lVert u \rVert^2 ,
   $$
   where $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$.
:::

## 직관

좁은 곳에 모인 파동함수는 가파르게 변해야 하므로 운동량의 몫이 큽니다. [[heisenberg-uncertainty-principle|하이젠베르크 불확정성 부등식]]은 이것을 한 변수의 급감소함수와 그 푸리에 변환으로 말했습니다. 여기서는 세 가지가 더해집니다. 함수가 아니라 $\mathbf{L}^2$의 원소에서 말하고, 변수가 여럿이며, 시간이 흐를 때 흩어짐이 어떻게 변하는지까지 말합니다. 그 항목의 $W$는 $\xi$의 흩어짐이고 운동량은 $2\pi\xi$이므로 상수가 $\frac{1}{16\pi^2}$에서 $\frac14$로 바뀝니다.

(3)의 등식은 고전역학의 $x(t) = x + tp$와 꼴이 같습니다. 시각 $t$의 위치를 재는 것은 처음 상태에서 $x + tp$를 재는 것과 같습니다. 분산이 시간의 이차식인 것도 두 확률변수의 합의 분산과 같은 계산입니다. 여기서 $\mathsf{C}$는 위치와 운동량이 함께 변하는 정도이고, $\mathsf{C} < 0$이면 오른쪽에 있는 몫이 왼쪽으로 가고 있어서 한동안 모입니다.

이 부등식은 에너지의 아래쪽 어림을 얻는 데 씁니다. 입자를 가두면 운동에너지가 커지므로 퍼텐셜에너지를 낮추려고 마음대로 좁힐 수 없습니다. 다만 평균에서 멀리 떨어진 곳에 조금이라도 몫이 있으면 분산이 커지므로, 분산이 아닌 다른 뜻의 좁음에 대해서는 말해 주지 않습니다.

## 증명

:::idea
(2)는 $x_j$ 방향으로 $s$만큼 민 상태에서 $x_k$의 평균이 $s$에 대하여 일차식이라는 분명한 사실을 $s = 0$에서 미분한 것이다. 밀기의 도함수가 $-\mathsf{D}_ju$이기 때문이다. (1)은 (2)와 코시–슈바르츠 부등식이고, (3)은 푸리에 변환한 쪽의 곱의 미분이다.
:::

:::hint
$\tau_su$가 $u$를 $e_j$ 방향으로 $s$만큼 민 것일 때 $\langle x_k\tau_su, \tau_su \rangle$를 $s$의 식으로 적어라.
:::

:::proof
**2의 증명.** $s \in \mathbb{R}$에 대하여 $\tau_s$를 $Jf$를 $Jf(\cdot - se_j)$로 보내는 평행이동이라 하자. 이것은 전사인 유니터리 사상이다([[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (3)). [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (4)에 의해 $\mathbf{F}\tau_su = \mathsf{M}_{\exp(-2\pi is\xi_j)}\mathbf{F}u$이고, 그 항목의 (3)에 의해 $\xi_j\mathbf{F}u$가 $\mathbf{L}^2$에 있으므로 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (6)의 (ii)에서 $s$가 $0$으로 갈 때
$$
\begin{aligned}
&\frac1s\,\mathbf{F}(\tau_su - u) \\
&\quad \to -2\pi i\xi_j\mathbf{F}u = -\mathbf{F}(\mathsf{D}_ju)
\end{aligned}
$$
이다. 곧 $\frac1s(\tau_su - u) \to -\mathsf{D}_ju$이다.

$\delta$를 $j = k$이면 $1$, $j \ne k$이면 $0$이라 하자. $x_k = (x - se_j)_k + s\delta$이므로 [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (2)의 (ix)에 의해 $x_k\tau_su$는 $\mathbf{L}^2$에 있고
$$
x_k\tau_su = \tau_s(x_ku + s\delta u)
$$
이다. 따라서 $\langle x_k\tau_su, \tau_su \rangle = \langle x_ku, u \rangle + s\delta\lVert u \rVert^2$이다. 한편
$$
\begin{aligned}
&\frac1s\bigl(\langle x_k\tau_su, \tau_su \rangle - \langle x_ku, u \rangle\bigr) \\
&\ = \Bigl\langle x_k\tau_su, \frac{\tau_su - u}{s} \Bigr\rangle \\
&\qquad + \Bigl\langle \frac{\tau_su - u}{s}, x_ku \Bigr\rangle
\end{aligned}
$$
이다. 둘째 항에서는 $\langle x_k(\tau_su - u), u \rangle = \langle \tau_su - u, x_ku \rangle$를 썼다(같은 항목의 (3)의 (iii)). $s$가 $0$으로 가면 $x_k\tau_su = \tau_s(x_ku) + s\delta\tau_su$는 $x_ku$로 수렴하므로 오른쪽은 $-\langle x_ku, \mathsf{D}_ju \rangle - \langle \mathsf{D}_ju, x_ku \rangle = -2\operatorname{Re}\langle x_ku, \mathsf{D}_ju \rangle$로 간다. 왼쪽은 $\delta\lVert u \rVert^2$이다. 같은 계산을 $x_k$ 대신 상수 $1$로 하면 $\lVert \tau_su \rVert = \lVert u \rVert$에서 $\operatorname{Re}\langle u, \mathsf{D}_ju \rangle = 0$이다.

**1의 증명.** 내적의 둘째 자리는 켤레선형이므로 $\langle y, P_ju \rangle = i\langle y, \mathsf{D}_ju \rangle$이다.
$$
\begin{aligned}
&\langle x_ju - au, P_ju - bu \rangle \\
&\ = i\langle x_ju - au, \mathsf{D}_ju \rangle \\
&\qquad - b\langle x_ju - au, u \rangle
\end{aligned}
$$
에서 마지막 내적은 실수이므로, 허수부는 (2)에 의해 $\operatorname{Re}\langle x_ju - au, \mathsf{D}_ju \rangle = -\frac12\lVert u \rVert^2$이다. 복소수의 절댓값은 허수부의 절댓값 이상이므로 코시–슈바르츠 부등식에서 (1)을 얻는다.

평균이 실수인 것은 $\langle x_ju, u \rangle = \langle u, x_ju \rangle$와 $\langle P_ju, u \rangle = -i\langle \mathsf{D}_ju, u \rangle$, (2)의 마지막 식에서 나온다. $\lVert u \rVert = 1$일 때 $a = \overline{x}_j$, $b = \overline{p}_j$로 두면 위의 내적의 실수부는 $\mathsf{C}$, 허수부는 $-\frac12$이므로 $\mathsf{V}_x\mathsf{V}_p \ge \mathsf{C}^2 + \frac14$이다.

**3의 증명.** $w = \mathbf{F}u$, $g(\xi) = e^{-2\pi^2it\lVert \xi \rVert^2}$이라 하자. [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (3)에 의해 $\mathsf{D}_jw = \mathbf{F}(-2\pi ix_ju)$가 있고 $\xi_jw$가 $\mathbf{L}^2$에 있다. $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이면 $\partial_j\overline{g} = 4\pi^2it\xi_j\overline{g}$이므로
$$
\begin{aligned}
&\langle gw, J\partial_j\varphi \rangle = \langle w, J(\overline{g}\,\partial_j\varphi) \rangle \\
&\ = \langle w, J\partial_j(\overline{g}\varphi) \rangle \\
&\qquad - \langle w, J(4\pi^2it\xi_j\overline{g}\varphi) \rangle \\
&\ = -\langle g\mathsf{D}_jw, J\varphi \rangle \\
&\qquad + 4\pi^2it\,\langle \xi_jgw, J\varphi \rangle
\end{aligned}
$$
이다. 따라서 $\mathsf{D}_j(gw) = g\mathsf{D}_jw - 4\pi^2it\,\xi_jgw$가 있다. 같은 (3)에 의해 $x_jU_0(t)u$가 $\mathbf{L}^2$에 있고, $-2\pi i$로 나누면
$$
\begin{aligned}
&\mathbf{F}(x_jU_0(t)u) \\
&\ = g\,\mathbf{F}(x_ju) + 2\pi t\,g\,\xi_jw
\end{aligned}
$$
이다. $\mathbf{F}(P_ju) = -i \cdot 2\pi i\xi_jw = 2\pi\xi_jw$이므로 이것은 $\mathbf{F}U_0(t)(x_ju + tP_ju)$이다.

$U_0(t)$가 내적을 지키므로 평균은 $\langle x_ju + tP_ju, u \rangle$이고, 분산은
$$
\begin{aligned}
&\lVert (x_ju - \overline{x}_ju) + t(P_ju - \overline{p}_ju) \rVert^2 \\
&\quad = \mathsf{V}_x + 2t\,\mathsf{C} + t^2\,\mathsf{V}_p
\end{aligned}
$$
이다. $P_j$에 대한 말은 [[free-schrodinger-equation|자유 슈뢰딩거 방정식을 푸리에 변환으로 풀기]]의 (4)의 (ii)이다.

**4의 증명.** $|x_j| \le \lVert x \rVert$이므로 모든 $x_ju$가 $\mathbf{L}^2$에 있고, [[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (2)의 (iv)에 의해 $\lVert \lVert x \rVert u \rVert^2 = \sum_j\lVert x_ju \rVert^2$이다. (2)를 $k = j$로 두고 $j$에 대하여 더하면
$$
\begin{aligned}
n\lVert u \rVert^2 &\le 2\sum_{j=1}^{n}\lVert x_ju \rVert\,\lVert \mathsf{D}_ju \rVert \\
&\le 2\,\bigl\lVert \lVert x \rVert u \bigr\rVert\,\lVert \mathsf{D}u \rVert
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[조화진동자의 가장 낮은 에너지]
$u \in \mathbf{H}^1(\mathbb{R}^n; \mathbb{C})$이고 $\lVert x \rVert u$가 $\mathbf{L}^2$에 있으며 $\lVert u \rVert = 1$이라 합시다. 운동에너지와 퍼텐셜에너지의 합은 (4)에서
$$
\begin{aligned}
&\frac12\lVert \mathsf{D}u \rVert^2 + \frac12\bigl\lVert \lVert x \rVert u \bigr\rVert^2 \\
&\quad \ge \lVert \mathsf{D}u \rVert\,\bigl\lVert \lVert x \rVert u \bigr\rVert \ge \frac n2
\end{aligned}
$$
입니다. $u$가 $\pi^{-n/4}e^{-\lVert x \rVert^2/2}$이면 $\partial_ju = -x_ju$이므로 두 항이 모두 $\frac12 \cdot \frac n2$이고 등호가 성립합니다. 고전 진동자는 멈추어 있으면 에너지가 $0$이지만, 여기서는 어떤 상태의 에너지도 $\frac n2$보다 작을 수 없습니다.
:::

:::example[모였다가 퍼지는 가우스 함수]
$n = 1$, $\beta > 0$이고 $u = \pi^{-1/4}e^{-(1 + i\beta)x^2/2}$이라 합시다. $u' = -(1 + i\beta)xu$이므로 $Pu = (i - \beta)xu$이고 $\int x^2|u|^2dx = \frac12$입니다. 따라서 평균은 모두 $0$이고
$$
\begin{gathered}
\mathsf{V}_x = \frac12, \quad \mathsf{V}_p = \frac{1 + \beta^2}{2}, \\
\mathsf{C} = -\frac\beta2
\end{gathered}
$$
입니다. (3)에서 시각 $t$의 분산은 $\frac12 - \beta t + \frac{1 + \beta^2}{2}t^2$입니다. 이것은 $t = \frac{\beta}{1 + \beta^2}$에서 가장 작고 그 값은 $\frac{1}{2(1 + \beta^2)}$입니다. $\beta = 3$이면 시각 $0.3$까지 분산이 $0.5$에서 $0.05$로 줄었다가 다시 늘어납니다. 가장 좁은 순간에 $\mathsf{V}_x\mathsf{V}_p$는 꼭 $\frac14$입니다.
:::

:::counterexample[모서리가 날카로운 상태의 운동량]
$n = 1$이고 $f$가 $[-a, a]$에서 $(2a)^{-1/2}$, 그 밖에서 $0$이라 합시다. 위치의 분산은 $\frac{a^2}{3}$입니다. 그러나 $\mathsf{F}f(\xi)$의 절댓값이 $|\sin 2\pi a\xi|/(\pi|\xi|\sqrt{2a})$이어서 $|\xi\mathsf{F}f(\xi)|^2$의 적분이 발산하므로 $\mathsf{D}_1Jf$가 없습니다. 이때 (1)은 말하지 않습니다. 틈을 막 지나온 입자의 운동량의 분산은 유한한 수가 아니라고 읽습니다.
:::

:::counterexample[서로 다른 방향의 위치와 운동량]
$n = 2$이면 $x_1$과 $P_2$ 사이에는 (1)과 같은 부등식이 없습니다. $\lambda > 0$이고 $u$가 $ce^{-x_1^2/(2\lambda^2) - \lambda^2x_2^2/2}$의 꼴로 노름이 $1$이면 $\lVert x_1u \rVert^2 = \frac{\lambda^2}{2}$입니다. $P_2u = i\lambda^2x_2u$이고 $\lVert x_2u \rVert^2 = \frac{1}{2\lambda^2}$이므로 $\lVert P_2u \rVert^2 = \frac{\lambda^2}{2}$입니다. 곱 $\lVert x_1u \rVert\,\lVert P_2u \rVert = \frac{\lambda^2}{2}$은 $\lambda$를 작게 하면 얼마든지 작아집니다.
:::

## 확인 질문

:::check[자유 입자의 위치의 분산이 시각 0, 1, 2에서 3, 2, 5이면 운동량의 분산은?]
$2$입니다. (3)에서 분산은 $3 + 2\mathsf{C}t + \mathsf{V}_pt^2$이므로 $3 + 2\mathsf{C} + \mathsf{V}_p = 2$, $3 + 4\mathsf{C} + 4\mathsf{V}_p = 5$입니다. 풀면 $\mathsf{V}_p = 2$, $\mathsf{C} = -\frac32$입니다. $\mathsf{V}_x\mathsf{V}_p = 6 \ge \frac14 + \frac94$이므로 (3)의 마지막 부등식과도 어긋나지 않습니다.
:::

:::check[실수값 함수가 주는 상태에서 $\mathsf{C}$는 얼마인가?]
$0$입니다. $u$가 실수인 원소이면 $x_ju$와 $\mathsf{D}_ju$도 실수인 원소이므로 $\langle x_ju, P_ju \rangle = i\langle x_ju, \mathsf{D}_ju \rangle$는 순허수이고 $\overline{p}_j = 0$입니다. 그래서 실수값인 상태에서 출발하면 분산은 앞뒤 어느 쪽으로든 늘기만 합니다.
:::
