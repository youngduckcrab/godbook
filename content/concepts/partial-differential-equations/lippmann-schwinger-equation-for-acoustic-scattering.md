---
title: 음향 산란의 리프만–슈윙거 방정식
title_en: The Lippmann–Schwinger Equation for Acoustic Scattering
aliases: [음향 산란의 부피 적분방정식, 산란의 보른 급수, Lippmann–Schwinger equation, volume integral equation for scattering, Born series in acoustic scattering]
kind: theorem
field: partial-differential-equations
msc: ["35P25", "45B05", "76Q05"]
level: grad
summary: 소리의 속력이 곳에 따라 달라지는 매질의 산란 문제가 공 위의 적분방정식 하나와 같다는 것을 증명한다. 대비가 작거나 파장이 길면 방정식을 되풀이해 넣는 급수로 풀 수 있고, 산란 진폭도 그 급수로 적힌다.
requires: [scattering-amplitude-and-cross-sections, scattering-by-a-penetrable-sphere, outgoing-volume-potential, complex-valued-integrals-over-open-sets, invertible-operators-and-neumann-series, space-of-bounded-functions-is-banach]
proof: full
sources:
  - ref: hyvonen-schatzle-inverse-born-scattering
    loc: "2절 식 (2.1)–(2.4) p.3, 2.1절 p.4"
    checked: original
    note: "평면에서 산란 문제의 해가 적분방정식 (2.2)를 만족하고 진폭이 (2.4)라는 것을 증명 없이 적고, p.4 에서 이 방정식을 고정점의 꼴로 보고 노이만 급수를 말한다. 출처의 대비 q 는 이 사이트의 q − 1 이다. 공간에서의 꼴과 거꾸로의 방향, 수로 드러낸 수렴 조건은 이 사이트에서 썼다."
  - ref: mansuripur-scattering-tutorial
    loc: "10절 식 (105)–(108) p.24"
    checked: original
    note: "슈뢰딩거 방정식에서 파동함수가 적분 안에 다시 나오는 적분방정식을 적고, 이것이 해가 아니라 방정식의 다른 꼴이라고 말한다. 그 부호의 약속에서는 퍼텐셜 앞이 음이다."
  - ref: rosu-elementary-quantum-mechanics
    loc: "7장 식 (25)–(35) pp.138–139, 식 (45)–(49) pp.142–143; 8장의 식 (3)–(5) p.147, 식 (10) p.148"
    checked: original
    note: "슈뢰딩거 방정식의 산란 문제를 그린 함수로 적분방정식으로 바꾸고, 그것을 되풀이해 넣어 급수를 얻는다. p.147 에서 이 적분방정식을 리프만–슈윙거 방정식이라 부른다. 급수가 언제 수렴하는지의 수로 된 조건과 거꾸로의 방향은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인을 거쳤다. 증명의 부호와 상수, 예시의 값을 다시 계산했다."
updated: 2027-01-02
added: 2027-01-02
---

:::statement
공간의 차원은 $3$이고 $k > 0$이다. 매질 $q$와 전체 파동, $\mathsf{p}_d$, 산란 진폭 $A(\hat{x}, d)$는 [[scattering-amplitude-and-cross-sections|산란 진폭과 산란 단면적]]의 것이고, 그 항목의 $R_*$을 여기서는 $R$로 쓴다. 곧 $q : \mathbb{R}^3 \to \mathbb{C}$는 유계이고 상자마다 적분가능하며 $\operatorname{Im}q \ge 0$이고 $\lVert x \rVert > R$에서 $q = 1$이다. $Q = B(0, R)$, $\overline{Q} = C(0, R)$이고
$$
\begin{aligned}
&m = q - 1, \quad |m| \le M, \\
&\theta = \frac{k^2R^2M}{2}
\end{aligned}
$$
으로 쓴다. $m$을 매질의 **대비**(contrast)라 한다. $u^i$는 $\mathbb{R}^3$ 전체에서 $\operatorname{lap} u^i + k^2u^i = 0$의 해이고, $\operatorname{VP}_k$는 [[outgoing-volume-potential|나가는 부피 퍼텐셜]]이다. 연속함수 $u : \overline{Q} \to \mathbb{C}$에 대한 방정식
$$
\begin{aligned}
&u(x) = u^i(x) \\
&\ + k^2\int_{Q - \{x\}}\Phi_k(x - y) \\
&\qquad\qquad \cdot m(y)u(y)\,dy \\
&\qquad (x \in \overline{Q})
\end{aligned}
$$
를 **리프만–슈윙거 방정식**(Lippmann–Schwinger equation)이라 한다. 짧게 $u = u^i + k^2\operatorname{VP}_k(mu)$이다. 다음이 성립한다.

1. (**같은 문제**) $u$가 $u^i$에 대한 전체 파동이면 $u|_{\overline{Q}}$는 리프만–슈윙거 방정식의 해이다. 거꾸로 $u \in C(\overline{Q}, \mathbb{C})$가 이 방정식의 해이면, 오른쪽의 식을 모든 $x \in \mathbb{R}^3$에서 읽어 늘린 함수는 $u^i$에 대한 전체 파동이다. 이 두 대응은 서로 역이다.
2. (**대비가 작을 때**) $\theta < 1$이면 전체 파동 $u$가 정확히 하나 있다. $u_0 = u^i$, $u_j = k^2\operatorname{VP}_k(mu_{j-1})$로 두면 $\mathbb{R}^3$에서
   $$
   u = \sum_{j=0}^{\infty}u_j
   $$
   이고, $L = \max_{\overline{Q}}|u^i|$일 때 $j \ge 1$이면 $\mathbb{R}^3$에서 $|u_j| \le \theta^jL$이다. 특히
   $$
   |u - u^i| \le \frac{\theta}{1 - \theta}L
   $$
   이다.
3. (**먼 곳에서의 모양**) $u$가 $u^i$에 대한 전체 파동이면 $u^s = u - u^i$의 먼 곳에서의 모양은
   $$
   \frac{k^2}{4\pi}\int_Qe^{-ik\langle \hat{x}, y \rangle}m(y)u(y)\,dy
   $$
   이다.
4. (**보른 급수**) $\theta < 1$이고 $u^i = \mathsf{p}_d$라 하자. $j \ge 1$일 때
   $$
   \begin{aligned}
   &A_j(\hat{x}, d) = \frac{k^2}{4\pi} \\
   &\ \cdot \int_Qe^{-ik\langle \hat{x}, y \rangle}m(y)u_{j-1}(y)\,dy
   \end{aligned}
   $$
   로 두면
   $$
   \begin{aligned}
   &A(\hat{x}, d) = \sum_{j=1}^{\infty}A_j(\hat{x}, d), \\
   &|A_j(\hat{x}, d)| \le \frac{2R}{3}\theta^j
   \end{aligned}
   $$
   이다. 이 급수를 **보른 급수**(Born series)라 한다.
:::

:::english
The space dimension is $3$ and $k > 0$. The medium $q$, total waves, $\mathsf{p}_d$ and the scattering amplitude $A(\hat{x}, d)$ are those of the item on the scattering amplitude and cross sections, with $R$ written for its $R_*$: $q : \mathbb{R}^3 \to \mathbb{C}$ is bounded and integrable on every box, $\operatorname{Im}q \ge 0$, and $q = 1$ for $\lVert x \rVert > R$. Put $Q = B(0, R)$, $\overline{Q} = C(0, R)$ and
$$
\begin{aligned}
&m = q - 1, \quad |m| \le M, \\
&\theta = \frac{k^2R^2M}{2} .
\end{aligned}
$$
The function $m$ is the **contrast** of the medium. Let $u^i$ be a solution of $\operatorname{lap} u^i + k^2u^i = 0$ in all of $\mathbb{R}^3$, and let $\operatorname{VP}_k$ be the outgoing volume potential. The equation
$$
\begin{aligned}
&u(x) = u^i(x) \\
&\ + k^2\int_{Q - \{x\}}\Phi_k(x - y) \\
&\qquad\qquad \cdot m(y)u(y)\,dy \\
&\qquad (x \in \overline{Q})
\end{aligned}
$$
for a continuous $u : \overline{Q} \to \mathbb{C}$ is the **Lippmann–Schwinger equation**; in short $u = u^i + k^2\operatorname{VP}_k(mu)$. The following hold.

1. (**The same problem**) If $u$ is a total wave for $u^i$, then $u|_{\overline{Q}}$ solves the Lippmann–Schwinger equation. Conversely, if $u \in C(\overline{Q}, \mathbb{C})$ solves it, then the function obtained by reading the right-hand side at all $x \in \mathbb{R}^3$ is a total wave for $u^i$. These two correspondences are inverse to each other.
2. (**Small contrast**) If $\theta < 1$, there is exactly one total wave $u$. With $u_0 = u^i$ and $u_j = k^2\operatorname{VP}_k(mu_{j-1})$ we have in $\mathbb{R}^3$
   $$
   u = \sum_{j=0}^{\infty}u_j ,
   $$
   and with $L = \max_{\overline{Q}}|u^i|$, $|u_j| \le \theta^jL$ in $\mathbb{R}^3$ for $j \ge 1$. In particular
   $$
   |u - u^i| \le \frac{\theta}{1 - \theta}L .
   $$
3. (**Far field**) If $u$ is a total wave for $u^i$, then the far field pattern of $u^s = u - u^i$ is
   $$
   \frac{k^2}{4\pi}\int_Qe^{-ik\langle \hat{x}, y \rangle}m(y)u(y)\,dy .
   $$
4. (**Born series**) Let $\theta < 1$ and $u^i = \mathsf{p}_d$. With
   $$
   \begin{aligned}
   &A_j(\hat{x}, d) = \frac{k^2}{4\pi} \\
   &\ \cdot \int_Qe^{-ik\langle \hat{x}, y \rangle}m(y)u_{j-1}(y)\,dy
   \end{aligned}
   $$
   for $j \ge 1$ we have
   $$
   \begin{aligned}
   &A(\hat{x}, d) = \sum_{j=1}^{\infty}A_j(\hat{x}, d), \\
   &|A_j(\hat{x}, d)| \le \frac{2R}{3}\theta^j .
   \end{aligned}
   $$
   This series is the **Born series**.
:::

## 직관

더운 공기 덩어리 속에서는 소리가 빨라집니다. 이런 덩어리에 소리가 부딪히면 벽이 없는데도 일부가 옆으로 튑니다. 이 일을 어떻게 셈할까요?

방정식 $\operatorname{lap} u + k^2qu = 0$을 $-\operatorname{lap} u - k^2u = k^2mu$로 옮겨 적어 봅시다. 왼쪽은 고른 매질의 방정식이고, 오른쪽은 매질이 다른 곳에만 있는 음원입니다. 매질의 한 점은 지나가는 파동에 흔들려, 그 자리의 파동의 크기에 비례하는 세기로 새 파동을 냅니다. 이 작은 음원들의 파동을 모두 더한 것이 산란파입니다. 리프만–슈윙거 방정식은 이 문장을 그대로 적은 것입니다.

오른쪽에도 모르는 $u$가 있으므로 이것은 답이 아니라 방정식입니다. 얻은 것이 무엇일까요? 첫째, 끝없는 공간의 문제가 공 하나 위의 문제로 줄었습니다. 둘째, 무한히 먼 곳의 조건이 따로 없습니다. 기본해가 나가는 파동이므로 조건이 식에 들어 있습니다.

급수의 항에도 뜻이 있습니다. $u_1$은 들어온 파동이 한 번 튄 것이고, $u_2$는 튄 파동이 매질의 다른 곳에서 다시 튄 것입니다. 한 번 튈 때마다 크기가 많아야 $\theta$배가 됩니다. $\theta < 1$이면 되풀이한 튐이 점점 작아져서 더할 수 있습니다.

## 증명

:::idea
$u^s$가 $-\operatorname{lap} u^s - k^2u^s = k^2mu$의 나가는 해라는 것과 부피 퍼텐셜이 그런 해로서 하나뿐이라는 것을 맞추어 본다. (2)는 적분 작용소의 노름이 $\theta$ 이하라는 것에서 나온다.
:::

:::hint[1]
전체 파동의 식에서 $u^i$의 몫을 빼면 $\int(\operatorname{grad} u^s \cdot \operatorname{grad}\varphi - k^2u^s\varphi) = k^2\int_Qmu\varphi$이다.
:::

:::hint[2]
$|f| \le F$이면 $|\operatorname{VP}_kf| \le \frac{R^2}{2}F$이다.
:::

:::proof
$m$은 $\lVert x \rVert > R$에서 $0$이고, $u$가 $\overline{Q}$에서 연속이면 $mu$는 $Q$에서 유계이고 상자마다 적분가능하다([[complex-valued-integrals-over-open-sets|복소수값 함수의 열린집합 위의 적분]]의 (2)).

**1의 증명.** $u$가 전체 파동이라 하자. $u^i$는 매끄러운 해이므로 부분적분하면, 콤팩트 집합 밖에서 $0$이고 연속미분가능한 $\varphi$에서 $\int(\operatorname{grad} u^i \cdot \operatorname{grad}\varphi - k^2u^i\varphi) = 0$이다. 전체 파동의 식에서 빼면
$$
\begin{aligned}
&\int_{\mathbb{R}^3}\bigl(\operatorname{grad} u^s \cdot \operatorname{grad}\varphi - k^2u^s\varphi\bigr) \\
&\quad = k^2\int_Qmu\varphi
\end{aligned}
$$
이다. $\varphi$가 두 번 연속미분가능하면 한 번 더 부분적분하여 왼쪽을 $-\int u^s(\operatorname{lap}\varphi + k^2\varphi)$로 적을 수 있다. $u^s$는 연속이고 $\lVert x \rVert > R$에서 방사하는 해이므로, 나가는 부피 퍼텐셜의 (2)에 의해 $\mathbb{R}^3$에서 $u^s = k^2\operatorname{VP}_k(mu)$이다.

거꾸로 $u \in C(\overline{Q}, \mathbb{C})$가 방정식의 해라 하고 $w = u^i + k^2\operatorname{VP}_k(mu)$를 $\mathbb{R}^3$의 함수라 하자. $\overline{Q}$에서 $w = u$이므로 $mu = mw$이다. 나가는 부피 퍼텐셜의 (1)의 (i)에 의해 $w$는 연속미분가능하고
$$
\begin{aligned}
&\int_{\mathbb{R}^3}\bigl(\operatorname{grad} w \cdot \operatorname{grad}\varphi - k^2w\varphi\bigr) \\
&\quad = k^2\int_Qmw\varphi
\end{aligned}
$$
이다. 이것이 전체 파동의 식이다. (1)의 (iii)에 의해 $w - u^i$는 방사하는 해이다.

전체 파동을 $\overline{Q}$로 제한했다가 늘리면 앞 문단의 등식에 의해 본래의 것이고, 해를 늘렸다가 제한하면 방정식에 의해 본래의 것이다.

**2의 증명.** $C(\overline{Q}, \mathbb{C})$에 최대 노름을 주면 바나흐 공간이다([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]). $Kg$를 $k^2\operatorname{VP}_k(mg)$의 $\overline{Q}$로의 제한이라 하자. 나가는 부피 퍼텐셜의 (3)의 (i)에 의해 $\mathbb{R}^3$에서
$$
\begin{aligned}
&|k^2\operatorname{VP}_k(mg)| \\
&\quad \le k^2\,\frac{R^2}{2}\,M\max_{\overline{Q}}|g| \\
&\quad = \theta\max_{\overline{Q}}|g|
\end{aligned}
$$
이므로 $\lVert K \rVert_{\mathrm{op}} \le \theta < 1$이다. [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (3)에 의해 방정식 $u - Ku = u^i|_{\overline{Q}}$의 해는 정확히 하나이고 $\sum_jK^ju^i$이다. (1)에 의해 전체 파동도 정확히 하나이다. 위의 부등식을 되풀이하면 $\mathbb{R}^3$에서 $|u_j| \le \theta^jL$이다. $\overline{Q}$에서 $u$의 부분합 $s_N = \sum_{j=0}^{N}u_j$는 $u$로 고르게 수렴하고, $\mathbb{R}^3$에서
$$
s_{N+1} = u^i + k^2\operatorname{VP}_k(ms_N)
$$
이므로 같은 부등식을 $u - s_N$에 쓰면 $s_{N+1}$은 $\mathbb{R}^3$에서 $u$로 고르게 수렴한다. 마지막 부등식은 등비급수의 합이다.

**3의 증명.** (1)에서 $u^s = k^2\operatorname{VP}_k(mu)$이다. 나가는 부피 퍼텐셜의 (1)의 (iii)을 쓴다.

**4의 증명.** $|\mathsf{p}_d| = 1$이므로 $L = 1$이고, $j \ge 1$이면
$$
\begin{aligned}
|A_j| &\le \frac{k^2}{4\pi}\,M\theta^{j-1}\,\frac{4\pi R^3}{3} \\
&= \frac{k^2R^3M}{3}\theta^{j-1} = \frac{2R}{3}\theta^j
\end{aligned}
$$
이다. $\sum_ju_j$는 $\overline{Q}$에서 고르게 수렴하므로 (3)의 적분에 항별로 넣을 수 있다.
:::

## 예시와 반례

:::example[조건을 수로 읽기]
반지름이 $1$인 공 안에서 $q = 1.5$이고 $k = 1$이면 $\theta = \frac{1 \cdot 1 \cdot 0.5}{2} = 0.25$입니다. 평면파를 비추면 (2)에 의해 산란파는 어디서나 $\frac{0.25}{0.75} = \frac13$ 이하입니다. 같은 매질에서 $k = 2$이면 $\theta = 1$이 되어 (2)를 쓸 수 없습니다. 파장이 절반이 되면 $\theta$는 네 배가 됩니다.
:::

:::example[매질이 없는 경우와 늘린 공]
$m = 0$이면 $\theta = 0$이고 $u = u^i$입니다. $R$는 $m$이 $0$이 아닌 곳을 모두 담기만 하면 됩니다. 같은 매질에 쓸데없이 큰 $R$를 쓰면 방정식의 해는 같지만 $\theta$가 커집니다. 그러므로 어림할 때에는 매질을 담는 가장 작은 공을 고르고, 필요하면 원점을 옮깁니다.
:::

:::counterexample[급수의 조건을 어겨도 해는 있을 수 있다]
$\theta < 1$은 해가 있기 위한 조건이 아닙니다. 반지름이 $1$인 공에서 $q = 1.5$이고 $k = 3$이면 $\theta = 2.25$입니다. 그런데 [[scattering-by-a-penetrable-sphere|소리가 지나가는 공]]의 급수가 밀도가 같은 경우의 전체 파동을 주므로 해는 있습니다. 조건이 깨졌다는 것은 이 증명이 작동하지 않는다는 뜻일 뿐입니다.
:::

:::counterexample[벽은 대비가 큰 매질이 아니다]
부드러운 물체나 단단한 물체는 이 방정식으로 다룰 수 없습니다. 벽에서는 파동의 값이나 미분이 끊어지는데, 유계인 $q$를 가진 매질의 전체 파동은 언제나 연속미분가능합니다. 벽의 문제에는 부피가 아니라 표면 위의 적분방정식을 씁니다.
:::

## 확인 질문

:::check[리프만–슈윙거 방정식에서 방사 조건은 어디로 갔나요?]
기본해 $\Phi_k$ 안에 들어 있습니다. $\Phi_k$가 나가는 파동이므로 그것을 겹친 $\operatorname{VP}_k(mu)$는 저절로 방사합니다. $e^{-ikr}$로 된 기본해를 쓰면 안으로 모여드는 파동의 문제가 됩니다.
:::

:::check[산란파를 알려면 공간 전체에서 u 를 알아야 하나요?]
아닙니다. $m \ne 0$인 곳의 $u$만 알면 됩니다. 그 밖의 값은 적분이 줍니다.
:::
