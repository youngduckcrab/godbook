---
title: 렐리히 정리
title_en: Rellich's Theorem
aliases: [렐리히 콤팩트성 정리, 렐리히–콘드라초프 정리, 소볼레프 공간의 콤팩트 포함, Rellich compactness theorem, Rellich–Kondrachov theorem, compact embedding]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "46B50"]
level: undergrad
summary: "유계 열린집합에서 경계가 0 인 𝐇¹ 의 원소를 𝐋² 의 원소로 보는 사상은 콤팩트 작용소이다. 상자에서는 경계 조건 없이도 그렇다. 정육면체를 잘게 나누어 조각마다 평균으로 바꾸는 유한 계수 작용소로 어림하며, 오차와 계수를 모두 셈할 수 있다."
requires: [l2-space-of-an-open-set, sobolev-space-h1, sobolev-space-h1-zero, weak-derivative, compact-operator, poincare-wirtinger-inequality-on-a-box, integral-on-an-open-set, restriction-and-zero-extension-in-l2, zero-extension-and-zero-on-a-ball, smooth-bump-functions, poincare-friedrichs-inequality]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, (S2) (p.4), (S4) (pp.4–5)"
    checked: original
    note: "출처는 W^{1,p}(Ω) 에서 L^p(Ω) 로 가는 포함이 콤팩트하다는 것을 증명 없이 적고, 유계인 열에서 𝐋² 로 수렴하는 부분열을 뽑는 꼴로 쓴다. 이 항목은 𝐇¹₀(Ω) 와 상자의 𝐇¹ 만 다루고, 부분열 대신 완전유계로 적는다."
  - ref: clason-finite-element-methods
    loc: "Theorem 2.3 (p.16)"
    checked: original
    note: "경계가 립시츠인 유계 열린집합에서 더 일반적인 지수의 포함을 증명 없이 적는다. 이 항목의 (1)은 경계에 관한 가정이 없는 대신 경계에서 0 인 원소만 다룬다."
  - ref: dionne-partial-differential-equations
    loc: "Imbedding 절의 In ℝⁿ 소절, sobolev.tex:3411 의 정리 (Rellich's Theorem)"
    checked: original
    note: "출처는 바깥으로 늘이는 작용소가 있는 유계 열린집합을 가정하고 푸리에 변환으로 증명한다. 이 항목의 증명은 푸리에 변환을 쓰지 않고, 정육면체로 나누어 평균하는 작용소와 상자의 푸앵카레–비르팅거 부등식을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]]의 것이고, $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$이다. 콤팩트 작용소와 유한 계수 작용소는 [[compact-operator|콤팩트 작용소]]의 것이다. **포함사상**은 $u$를 $u$로 보내는 사상이다.

1. (렐리히 정리) $\Omega$가 유계이면 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$는 콤팩트 작용소이다. 곧 양수 $C$와 $\varepsilon$마다 $\mathbf{H}^1_0(\Omega)$의 유한 부분집합 $G$가 있어, $\lVert u \rVert_{\mathbf{H}^1} \le C$인 모든 $u \in \mathbf{H}^1_0(\Omega)$에 대하여 $\lVert u - g \rVert < \varepsilon$인 $g \in G$가 있다.
2. (상자) $Q = \{x \in \mathbb{R}^n : \text{모든 } j\text{에서 } a_j < x_j < a_j + \ell_j\}$이고 $\ell_j > 0$이라 하자.
   - (i) 포함사상 $\mathbf{H}^1(Q) \to \mathbf{L}^2(Q)$는 콤팩트 작용소이다.
   - (ii) 자연수 $N$마다 상의 차원이 $N^n$ 이하인 유한 계수 작용소 $P_N : \mathbf{L}^2(Q) \to \mathbf{L}^2(Q)$가 있어, 모든 $u \in \mathbf{H}^1(Q)$에서
     $$
     \begin{aligned}
     &\lVert u - P_Nu \rVert^2 \\
     &\quad \le \frac{1}{\pi^2N^2}\sum_{j=1}^{n}\ell_j^2\,\lVert \mathsf{D}_ju \rVert^2
     \end{aligned}
     $$
     이다.
3. (부분공간) $\Omega$가 유계이고 $W$가 $\mathbf{H}^1_0(\Omega)$의 부분공간이면 포함사상 $W \to \mathbf{L}^2(\Omega)$는 콤팩트 작용소이다.
4. (콤팩트하지 않은 것)
   - (i) 포함사상 $\mathbf{H}^1_0(\mathbb{R}^n) \to \mathbf{L}^2(\mathbb{R}^n)$과 $\mathbf{H}^1(\mathbb{R}^n) \to \mathbf{L}^2(\mathbb{R}^n)$은 콤팩트 작용소가 아니다.
   - (ii) $\Omega \ne \emptyset$이면 $\mathbf{L}^2(\Omega)$의 항등함수는 콤팩트 작용소가 아니다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$, and $\lVert \mathsf{D}u \rVert^2 = \sum_{j=1}^{n}\lVert \mathsf{D}_ju \rVert^2$. The **inclusion** is the map sending $u$ to $u$.

1. (**Rellich's theorem**) If $\Omega$ is bounded, the inclusion $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$ is a compact operator. That is, for all positive $C$ and $\varepsilon$ there is a finite subset $G$ of $\mathbf{H}^1_0(\Omega)$ such that every $u \in \mathbf{H}^1_0(\Omega)$ with $\lVert u \rVert_{\mathbf{H}^1} \le C$ satisfies $\lVert u - g \rVert < \varepsilon$ for some $g \in G$.
2. (Boxes) Let $Q = \{x \in \mathbb{R}^n : a_j < x_j < a_j + \ell_j \text{ for every } j\}$ with $\ell_j > 0$.
   - (i) The inclusion $\mathbf{H}^1(Q) \to \mathbf{L}^2(Q)$ is a compact operator.
   - (ii) For every natural number $N$ there is a finite-rank operator $P_N : \mathbf{L}^2(Q) \to \mathbf{L}^2(Q)$ whose range has dimension at most $N^n$ such that for every $u \in \mathbf{H}^1(Q)$
     $$
     \begin{aligned}
     &\lVert u - P_Nu \rVert^2 \\
     &\quad \le \frac{1}{\pi^2N^2}\sum_{j=1}^{n}\ell_j^2\,\lVert \mathsf{D}_ju \rVert^2.
     \end{aligned}
     $$
3. (Subspaces) If $\Omega$ is bounded and $W$ is a subspace of $\mathbf{H}^1_0(\Omega)$, the inclusion $W \to \mathbf{L}^2(\Omega)$ is a compact operator.
4. (Failures of compactness)
   - (i) The inclusions $\mathbf{H}^1_0(\mathbb{R}^n) \to \mathbf{L}^2(\mathbb{R}^n)$ and $\mathbf{H}^1(\mathbb{R}^n) \to \mathbf{L}^2(\mathbb{R}^n)$ are not compact operators.
   - (ii) If $\Omega \ne \emptyset$, the identity map of $\mathbf{L}^2(\Omega)$ is not a compact operator.
:::

## 직관

무한차원 공간의 단위 공에는 서로 멀리 떨어진 벡터가 끝없이 많습니다. $\mathbf{L}^2$에서 그런 벡터를 만드는 쉬운 방법이 둘 있습니다. 점점 빠르게 진동시키거나, 점점 먼 곳으로 밀어내는 것입니다. 약한 도함수의 노름까지 묶어 두면 빠른 진동이 막히고, 영역을 유계로 잡으면 밀어낼 곳이 없습니다. 경계에서 $0$인 원소에서는 이 둘을 막는 것으로 충분합니다. 오차를 조금 허락하면 유한 개의 벡터로 모두를 대신할 수 있습니다.

사진을 정사각형 칸으로 나누어 칸마다 평균색 하나로 바꾸는 것을 생각합시다. 밝기가 갑자기 변하지 않는 사진이라면 칸이 작을 때 바꾼 것과 원래의 것이 비슷합니다. 바꾼 사진은 칸의 수만큼의 숫자로 정해지므로 유한차원입니다. (2)의 (ii)는 이 이야기를 숫자로 적은 것입니다. 한 변을 $N$등분하면 오차는 $1/N$에 비례하고 숫자는 $N^n$개 듭니다.

(1)에 경계의 모양에 관한 가정이 없는 것은 경계에서 $0$인 원소를 큰 상자까지 $0$으로 늘일 수 있기 때문입니다. $\mathbf{H}^1(\Omega)$에서는 이 길이 막히고, 아래 반례처럼 유계인 영역에서도 콤팩트하지 않을 수 있습니다.

## 증명

:::idea
상자를 $N^n$개의 같은 상자로 나누고 조각마다 평균으로 바꾸는 작용소를 $P_N$이라 합니다. 조각마다 [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]을 쓰면 오차가 $1/N$의 꼴로 줄어듭니다. 포함사상은 유한 계수 작용소의 작용소 노름 극한이 됩니다. 일반 영역은 상자 안에 넣고 영 연장합니다.
:::

:::hint
조각의 변의 길이는 $\ell_j/N$입니다. 조각마다의 부등식을 더하면 오른쪽에 전체의 $\lVert \mathsf{D}_ju \rVert^2$이 나옵니다.
:::

:::hint
(4)의 (i)에서는 한 함수를 서로 겹치지 않게 밀어 보십시오. 노름은 그대로이고 서로의 거리도 모두 같습니다.
:::

:::proof
**2의 증명.** $N$이 자연수라 하자. $Q$의 각 변을 $N$등분하여 변의 길이가 $\ell_1/N, \dots, \ell_n/N$인 열린 상자 $Q_1, \dots, Q_q$를 얻는다. $q = N^n$이다. 이들은 둘씩 서로소이고, $Q$에서 이들을 뺀 집합은 좌표 하나가 상수인 부분집합 유한 개의 합집합이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (i)에 의해 $Q$에서 뺄 수 있는 집합이다. $\operatorname{res}$와 $\operatorname{ext}$를 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이라 하고, $v \in \mathbf{L}^2(Q_i)$의 평균을 $\overline{v} = \operatorname{vol}(Q_i)^{-1}\langle v, J_{Q_i}1 \rangle$로 쓴다. $u \in \mathbf{L}^2(Q)$에 대하여
$$
P_Nu = \sum_{i=1}^{q}\overline{\operatorname{res}_{Q_i}u}\,\operatorname{ext}_Q(J_{Q_i}1)
$$
로 둔다. $P_N$은 선형이고 유계이며 그 상은 $q$개의 벡터의 생성에 들므로, $P_N$은 상의 차원이 $N^n$ 이하인 유한 계수 작용소이다.

$u \in \mathbf{H}^1(Q)$라 하자. $u_i = \operatorname{res}_{Q_i}u$는 $\mathbf{H}^1(Q_i)$의 원소이고 $\mathsf{D}_ju_i = \operatorname{res}_{Q_i}(\mathsf{D}_ju)$이다. $\operatorname{res}_{Q_i}(P_Nu) = \overline{u_i}\,J_{Q_i}1$이므로 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)과 [[poincare-wirtinger-inequality-on-a-box|상자 위의 푸앵카레–비르팅거 부등식]]의 (1)에 의해
$$
\begin{aligned}
&\lVert u - P_Nu \rVert^2 \\
&\ = \sum_{i=1}^{q}\lVert u_i - \overline{u_i}\,J_{Q_i}1 \rVert^2 \\
&\ \le \sum_{i=1}^{q}\frac{1}{\pi^2}\sum_{j=1}^{n}\frac{\ell_j^2}{N^2}\lVert \operatorname{res}_{Q_i}(\mathsf{D}_ju) \rVert^2 \\
&\ = \frac{1}{\pi^2N^2}\sum_{j=1}^{n}\ell_j^2\,\lVert \mathsf{D}_ju \rVert^2
\end{aligned}
$$
이다. 이것이 (ii)이다.

$\iota_Q : \mathbf{H}^1(Q) \to \mathbf{L}^2(Q)$를 포함사상, $\ell$을 $\ell_1, \dots, \ell_n$ 가운데 가장 큰 수라 하자. (ii)에 의해 $\lVert \iota_Q - P_N\iota_Q \rVert_{\mathrm{op}} \le \ell/(\pi N)$이다. [[compact-operator|콤팩트 작용소]]의 (6)에 의해 $P_N\iota_Q$는 콤팩트 작용소이고, $N$을 크게 잡으면 차이의 노름이 얼마든지 작으므로 그 (5)에 의해 $\iota_Q$는 콤팩트 작용소이다.

**1의 증명.** $\Omega$가 유계이므로 (2)와 같은 상자 $Q$를 $\Omega \subseteq Q$가 되게 잡는다. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $\operatorname{ext}_Q$는 $\mathbf{H}^1_0(\Omega)$에서 $\mathbf{H}^1(Q)$로의 유계 작용소이다. $u \in \mathbf{H}^1_0(\Omega)$이면 $u = \operatorname{res}_\Omega(\operatorname{ext}_Qu)$이므로 (1)의 포함사상은 세 유계 작용소
$$
\begin{gathered}
\operatorname{ext}_Q : \mathbf{H}^1_0(\Omega) \to \mathbf{H}^1(Q), \\
\iota_Q : \mathbf{H}^1(Q) \to \mathbf{L}^2(Q), \\
\operatorname{res}_\Omega : \mathbf{L}^2(Q) \to \mathbf{L}^2(\Omega)
\end{gathered}
$$
의 합성이다. 가운데가 콤팩트 작용소이므로 콤팩트 작용소의 (3)에 의해 합성도 그렇다. 둘째 문장은 콤팩트 작용소의 (1)의 (c)를 $\varepsilon/C$에 쓰고 얻은 유한집합의 원소에 $C$를 곱한 것이다.

**3의 증명.** (1)의 사상을 부분공간 $W$로 제한한 것이므로 콤팩트 작용소의 (4)에서 나온다.

**4의 증명.** (i) [[smooth-bump-functions|매끄러운 범프 함수]]의 (2)에 의해 $B(0, 1)$의 한 콤팩트 집합 밖에서 $0$이고 상수 $0$이 아닌 $\varphi \in C_c^\infty(\mathbb{R}^n)$이 있다. 자연수 $m$에 대하여 $\varphi_m(x) = \varphi(x - 3me_1)$, $u_m = J_{\mathbb{R}^n}\varphi_m$으로 두자. $u_m \in \mathbf{H}^1_0(\mathbb{R}^n)$이고, $\lVert u_m \rVert_{\mathbf{H}^1}$은 $m$에 따르지 않는 수이며, $\lVert u_m \rVert = \lVert \varphi \rVert = \gamma > 0$이다. $m \ne l$이면 $\varphi_m$과 $\varphi_l$은 둘 가운데 하나가 늘 $0$이므로 $\lVert u_m - u_l \rVert = \sqrt{2}\,\gamma$이다. 포함사상이 콤팩트 작용소이면 $\{u_m\}$은 $\mathbf{L}^2(\mathbb{R}^n)$에서 완전유계이고, 반지름이 $\gamma/2$인 유한 개의 공이 모든 $u_m$을 덮는다. 그러면 한 공에 드는 $u_m$과 $u_l$이 있는데($m \ne l$), 그 거리는 $\gamma$보다 작으므로 모순이다.

(ii) $\Omega \ne \emptyset$이면 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (4)의 (ii)에 의해 $\mathbf{L}^2(\Omega)$는 무한차원이므로, 콤팩트 작용소의 (7)에 의해 항등함수는 콤팩트 작용소가 아니다.
:::

## 예시와 반례

:::example[일차함수의 평균]
$Q = (0, 1)$이고 $f(x) = x$라 합시다. 길이가 $1/N$인 조각에서 $f$와 평균의 차의 제곱의 적분은 $\frac{1}{12N^3}$이므로 $\lVert J_Qf - P_NJ_Qf \rVert = \frac{1}{\sqrt{12}\,N}$이고, 약 $0.289/N$입니다. (2)의 (ii)가 주는 어림은 $\frac{1}{\pi N}$, 약 $0.318/N$입니다.
:::

:::example[빨리 진동하는 함수]
$\Omega = (0, 1)$에서 $u_m = J_\Omega f_m$, $f_m(x) = \sin(m\pi x)$라 합시다. $\lVert u_m \rVert^2 = \frac12$이고 $m \ne l$이면 $\lVert u_m - u_l \rVert = 1$이므로 $\{u_m\}$은 $\mathbf{L}^2(\Omega)$에서 완전유계가 아닙니다. (1)과 어긋나지 않습니다. $\lVert \mathsf{D}_1u_m \rVert = m\pi/\sqrt{2}$가 유계가 아니기 때문입니다. 유계가 되게 $\frac1mu_m$으로 줄이면 $\mathbf{L}^2(\Omega)$에서 $0$으로 수렴합니다.
:::

:::counterexample[유계인 영역의 𝐇¹]
$\Omega$가 자연수 $k$에 대한 열린구간 $I_k = \bigl(\frac{1}{k+1}, \frac1k\bigr)$의 합집합이라 합시다. $I_k$에서 $(k(k+1))^{1/2}$이고 나머지에서 $0$인 함수가 주는 원소를 $u_k$라 하면 $\lVert u_k \rVert = 1$이고 $\mathsf{D}_1u_k = 0$입니다. 그래서 $\lVert u_k \rVert_{\mathbf{H}^1} = 1$입니다. $k \ne l$이면 $\lVert u_k - u_l \rVert = \sqrt{2}$이므로 포함사상 $\mathbf{H}^1(\Omega) \to \mathbf{L}^2(\Omega)$는 콤팩트 작용소가 아닙니다. $\Omega$는 유계이므로 (1)의 가정은 성립합니다. $u_k$가 $\mathbf{H}^1_0(\Omega)$의 원소가 아니어서 (1)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[길이가 1 인 줄에서 P_N 의 오차를 기울기의 노름의 100분의 1 아래로 줄이려면 몇 조각이면 되는가?]
$n = 1$, $\ell_1 = 1$이면 (2)의 (ii)의 오차는 $\frac{1}{\pi N}\lVert \mathsf{D}_1u \rVert$ 이하입니다. $\pi N \ge 100$이면 되므로 $32$조각이면 충분합니다.
:::

:::check[푸앵카레–프리드릭스 부등식이 성립하는 영역이면 (1)도 성립하는가?]
아닙니다. $\mathbb{R}^2$의 띠 $\Omega = \{x : 0 < x_2 < 1\}$에서는 [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)이 성립합니다. 그러나 $0$이 아닌 $\varphi \in C_c^\infty(\Omega)$를 $x_1$ 방향으로 겹치지 않게 밀면 (4)의 (i)의 증명이 그대로 통하므로, 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$는 콤팩트 작용소가 아닙니다.
:::
