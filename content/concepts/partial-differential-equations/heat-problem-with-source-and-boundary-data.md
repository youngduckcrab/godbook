---
title: 열원과 변하는 경계 온도
title_en: Sources and Time-Dependent Boundary Temperatures
aliases: [비동차 열방정식의 고유함수 전개, 비동차 경계 조건의 열방정식, 정상해를 빼는 방법, nonhomogeneous heat problem, nonhomogeneous boundary conditions, eigenfunction expansion with a source]
kind: method
field: partial-differential-equations
msc: ["35K20", "35K05", "35C10"]
level: grad
summary: "열원이 있거나 경계 온도가 0이 아닌 유계 영역의 문제를 세 걸음으로 푼다. 시각에 따르지 않는 자료는 정상해를 빼고, 시각에 따르는 경계 온도는 영역 안으로 늘인 함수를 빼며, 남은 열원은 고유함수의 계수마다 상미분방정식으로 푼다. 자료가 매끄럽고 처음 온도와 경계 온도가 맞으면 해가 정확히 하나 있음을 증명한다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, interior-and-closure, boundary, smooth-map-on-a-subset, heat-equation-in-n-variables, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, parameter-integrals-over-open-sets, iterated-integrals-on-open-sets, orthonormal-basis-of-a-hilbert-space, continuous-on-compact-is-uniformly-continuous, weak-maximum-principle-for-weak-solutions, boundary-continuity-by-barriers, classical-solvability-of-the-poisson-problem, dirichlet-eigenvalues-of-a-bounded-open-set, bounds-for-dirichlet-eigenfunctions, dirichlet-heat-problem-on-a-domain, maximum-principle-for-parabolic-equations, interior-regularity-for-the-heat-equation]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "10.3.2 The inhomogeneous heat equation (pp.144–146), 10.4 The finite Fourier transform 의 식 (374)–(376) (p.150)과 경계 자료를 빼는 방법 (pp.158–160)"
    checked: original
    note: "출처는 끝 온도가 0 인 구간에서 뒤아멜의 원리로 계수마다의 적분을 얻고, 열원이 시각에 따르지 않으면 해가 정상해로 간다는 것을 식으로 확인한다. 10.4절은 고유함수로 펼친 계수의 상미분방정식과 그 해 (376)을 일반의 영역에서 적고, 자료가 시각에 따르지 않으면 정상해를, 따르면 같은 경계값을 갖는 함수를 빼라고 한다. 세 걸음의 차례와 (3)의 식이 이것과 같다. 확인 질문 '열원 F 가 시각에 따르지 않고 f = 0, g = 0 이면 (3)에서 계수는 무엇이고 어디로 가나요?'의 계수는 출처의 식 (353)과 같은 대상이다. 존재와 유일성의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Separation of Variables 절, 경계 온도가 시각에 따르는 예 (heat.tex:1629–1756)"
    checked: original
    note: "출처는 구간의 두 끝 온도를 잇는 일차함수를 빼서 경계 온도를 없애고 사인 급수의 계수마다 상미분방정식을 푼다. 둘째와 셋째 걸음이 이 방법이다. 예시 '처음부터 끝까지: 한 끝이 데워지는 막대'는 이 예와 같은 발상이고, 출처의 두 끝 온도는 t² 과 1 이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이며 경계 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. 함수 $F$, $g$, $f$가 주어졌을 때
$$
\begin{aligned}
\partial_tu &= \operatorname{lap}u + F & &(\Omega \times (0, \infty)), \\
u &= g & &(\partial\Omega), \\
u(x, 0) &= f(x) & &(x \in \overline{\Omega})
\end{aligned}
$$
를 푼다. 해의 뜻은 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 것이고, 닫힌 영역에서 처음 시각까지 연속인 것을 찾는다. 디리클레 고윳값 $(\lambda_k)$, 정규직교 기저 $(e_k)$, 고유함수 $U_k$는 [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]], 열흐름은 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (1)의 것이다. $\overline{\Omega}$와 $\partial\Omega$는 [[interior-and-closure|폐포]]와 [[boundary|경계]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다.

**쓸 수 있는 때.** 영역이 유계이고 계수가 시각에 따르지 않으며, 경계 온도를 영역 안으로 매끄럽게 늘일 수 있을 때이다.

**절차.**

- 첫째, $F$와 $g$가 시각에 따르지 않으면 정상해, 곧 $-\operatorname{lap}U_\infty = F$이고 경계에서 $g$인 $U_\infty$를 구해 뺀다. 남는 것은 $f - U_\infty$의 열흐름이다.
- 둘째, $g$가 시각에 따르면 $\partial\Omega$에서 $G = g$인 함수 $G(x, t)$를 하나 골라 뺀다. 나머지 $w = u - G$는 경계에서 $0$이고, 열원이 $F - \partial_tG + \operatorname{lap}G$, 처음 온도가 $f - G(\cdot, 0)$인 문제의 해이다.
- 셋째, 열원 $F$와 경계 온도 $0$이 남았으면 $w = \sum_kw_k(t)U_k$로 두고 계수마다
  $$
  \begin{aligned}
  w_k' &= -\lambda_kw_k + F_k(t), \\
  F_k(t) &= \int_\Omega F(x, t)U_k(x)\,dx
  \end{aligned}
  $$
  를 푼다. 처음 값은 처음 온도의 $k$번째 계수이다.

**안 되는 때.** $\partial\Omega$의 어떤 점에서 처음 온도가 시각 $0$의 경계 온도와 다르면 처음 시각까지 연속인 해는 없다. 그때에는 그 뜻을 버리고 셋째 걸음의 급수나 제곱평균의 뜻으로 푼다. 계수 $F_k$가 천천히 줄어들면 급수의 수렴이 느리므로, 시각에 따르지 않는 부분은 언제나 첫째 걸음으로 먼저 빼는 것이 좋다.

다음이 성립한다.

1. (**정상 자료**) $F : \Omega \to \mathbb{R}$가 유계이고 매끄럽고, $g$가 $\overline{\Omega}$를 포함하는 열린집합에서 두 번 연속미분가능하며, $f : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\partial\Omega$에서 $f = g$라 하자. $U_\infty$를 $-\operatorname{lap}U_\infty = F$이고 $\partial\Omega$에서 $g$인 $\overline{\Omega}$ 위의 연속함수라 하고([[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (2)), $z$를 $f - U_\infty$의 열흐름이라 하자. $\overline{\Omega} \times [0, \infty)$에서 연속인 해는 $u = U_\infty + z$ 하나뿐이다. $\Omega$만으로 정해지는 실수 $C$가 있어 $t \ge 1$에서
   $$
   \begin{aligned}
   &|u(x, t) - U_\infty(x)| \\
   &\quad \le C\,\lVert J_\Omega(f - U_\infty) \rVert\,e^{-\lambda_1t}
   \end{aligned}
   $$
   이다.
2. (**변하는 자료**) $F, G : \mathbb{R}^n \times \mathbb{R} \to \mathbb{R}$가 매끄럽고 $f : \overline{\Omega} \to \mathbb{R}$가 연속이며 $\partial\Omega$에서 $f = G(\cdot, 0)$이라 하자. $g$는 $G$를 $\partial\Omega \times [0, \infty)$로 제한한 것이다. 그러면 $\overline{\Omega} \times [0, \infty)$에서 연속인 해 $u$가 정확히 하나 있고, $u$는 $\Omega \times (0, \infty)$에서 매끄럽다.
3. (**계수**) (2)에서 $G = 0$이면, $t \ge 0$에서 $u(\cdot, t)$의 계수는
   $$
   \begin{aligned}
   &\langle J_\Omega u(\cdot, t), e_k \rangle = e^{-\lambda_kt}\langle J_\Omega f, e_k \rangle \\
   &\quad + \int_0^t e^{-\lambda_k(t-s)}F_k(s)\,ds
   \end{aligned}
   $$
   이다.
4. (**크기**) (2)에서 $T > 0$이고, $\overline{\Omega} \times \{0\}$과 $\partial\Omega \times [0, T]$에서 $|u| \le \beta$이며 $\Omega \times (0, T)$에서 $|F| \le M$이면, $\overline{\Omega} \times [0, T]$에서 $|u(x, t)| \le \beta + Mt$이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$ satisfying the exterior ball condition at every boundary point. Given $F$, $g$, $f$, we solve $\partial_tu = \operatorname{lap}u + F$ in $\Omega$ for $t > 0$, $u = g$ on $\partial\Omega$, $u(x, 0) = f(x)$ on $\overline{\Omega}$, looking for $u$ continuous on the closed domain down to the initial time.

**When it applies.** The domain is bounded, the coefficients do not depend on time, and the boundary temperature extends smoothly into the domain.

**Procedure.** First, if $F$ and $g$ do not depend on time, find the steady state $U_\infty$ with $-\operatorname{lap}U_\infty = F$ and boundary values $g$, and subtract it; what remains is the heat flow of $f - U_\infty$. Second, if $g$ depends on time, choose $G(x, t)$ with $G = g$ on $\partial\Omega$ and subtract it; $w = u - G$ vanishes on the boundary, with source $F - \partial_tG + \operatorname{lap}G$ and initial temperature $f - G(\cdot, 0)$. Third, with a source $F$ and zero boundary temperature, put $w = \sum_kw_k(t)U_k$ and solve $w_k' = -\lambda_kw_k + F_k(t)$, $F_k(t) = \int_\Omega F(x, t)U_k(x)\,dx$, for each coefficient.

**When it fails.** If the initial temperature differs from the boundary temperature at time $0$ at some point of $\partial\Omega$, there is no solution continuous down to the initial time; one then uses the series in the mean-square sense. If the coefficients $F_k$ decay slowly, the series converges slowly, so the time-independent part should be removed by the first step.

1. (**Steady data**) Let $F$ be bounded and smooth on $\Omega$, let $g$ be twice continuously differentiable on an open set containing $\overline{\Omega}$, and let $f : \overline{\Omega} \to \mathbb{R}$ be continuous with $f = g$ on $\partial\Omega$. Let $U_\infty$ be the steady state and $z$ the heat flow of $f - U_\infty$. The only solution continuous on $\overline{\Omega} \times [0, \infty)$ is $u = U_\infty + z$. There is $C$ depending only on $\Omega$ with $|u(x, t) - U_\infty(x)| \le C\lVert J_\Omega(f - U_\infty) \rVert e^{-\lambda_1t}$ for $t \ge 1$.
2. (**Varying data**) Let $F, G : \mathbb{R}^n \times \mathbb{R} \to \mathbb{R}$ be smooth, $f : \overline{\Omega} \to \mathbb{R}$ continuous with $f = G(\cdot, 0)$ on $\partial\Omega$, and $g$ the restriction of $G$ to $\partial\Omega \times [0, \infty)$. Then there is exactly one solution $u$ continuous on $\overline{\Omega} \times [0, \infty)$, and $u$ is smooth in $\Omega \times (0, \infty)$.
3. (**Coefficients**) If $G = 0$ in (2), then for $t \ge 0$ we have $\langle J_\Omega u(\cdot, t), e_k \rangle = e^{-\lambda_kt}\langle J_\Omega f, e_k \rangle + \int_0^t e^{-\lambda_k(t-s)}F_k(s)\,ds$.
4. (**Size**) If in (2) $|u| \le \beta$ on $\overline{\Omega} \times \{0\}$ and on $\partial\Omega \times [0, T]$, and $|F| \le M$ in $\Omega \times (0, T)$, then $|u(x, t)| \le \beta + Mt$ on $\overline{\Omega} \times [0, T]$.
:::

## 직관

방정식이 선형이므로 문제를 쪼갤 수 있습니다. 시각에 따르지 않는 자료는 결국 온도를 정상해로 데려가고, 거기까지 가는 동안의 차이는 자료가 모두 $0$인 문제의 열흐름입니다. 차이의 문제에는 열원도 경계 온도도 없으므로 앞에서 푼 것을 그대로 씁니다.

경계 온도가 시각에 따라 변하면 정상해라는 말이 없습니다. 대신 경계에서만 맞는 아무 함수 $G$를 빼고, 그 때문에 생긴 어긋남을 열원으로 넘깁니다. $G$를 어떻게 골라도 답은 같지만 좋은 $G$를 고르면 계산이 줄어듭니다. 구간에서는 두 끝 온도를 잇는 일차함수가 좋습니다. $\operatorname{lap}G = 0$이기 때문입니다.

셋째 걸음의 식 $\int_0^te^{-\lambda_k(t-s)}F_k(s)\,ds$는 시각 $s$에 넣은 열이 남은 시간 $t - s$ 동안 식은 것을 모두 더한 것입니다. $\lambda_k$가 모두 양수이므로 오래전에 넣은 열은 잊힙니다.

## 왜 올바른가

:::idea
어려운 곳은 (2)의 존재이다. 계수의 식으로 바로 급수를 쓰면 경계와 처음 시각까지의 연속을 보이기 어렵다. 시각마다 정상 문제의 해를 먼저 빼면 나머지는 열흐름의 적분이 되고, 연속이 눈에 보인다. 그것이 방정식을 만족하는지는 시험함수로 확인한다.
:::

:::hint
$\partial\Omega$에서 $0$이고 $-\operatorname{lap}w = F(\cdot, t)$인 $w$를 $\mathsf{N}F(t)$라 하자. $u - \mathsf{N}F(t)$의 계수는 어떤 적분인가? $F_k$를 부분적분하라.
:::

:::hint
시험함수 $\varphi$의 $k$번째 계수를 $\varphi_k(t)$라 하면, 확인할 식의 $k$번째 항은 $(v_k\varphi_k)'$이다.
:::

:::proof
**유일성과 (4).** 두 해의 차는 $\overline{\Omega} \times [0, T]$에서 연속이고 포물 경계에서 $0$이며 열방정식의 해이므로 [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (3)에 의해 $0$이다. $T$는 아무 양수이다. (4)는 그 항목의 (4)이다.

**(1).** $f - U_\infty$는 연속이고 $\partial\Omega$에서 $0$이므로 열흐름 $z$가 있고, $U_\infty + z$는 조건을 모두 만족한다. 디리클레 문제 항목의 (4)의 증명에서 $m$ 대신 $0$을 쓰면 $t \ge 1$에서 $|z| \le C\lVert J_\Omega(f - U_\infty) \rVert e^{-\lambda_1t}$이다. 곧
$$
\begin{aligned}
&\sum_{k=1}^{\infty} |c_k|e^{-\lambda_kt}|U_k| \\
&\ \le \Bigl(\sum_{k=1}^{\infty} C_n\lambda_k^{n/4}e^{-\lambda_k/2}\Bigr) \\
&\quad \cdot \lVert J_\Omega(f - U_\infty) \rVert\,e^{-\lambda_1(t - 1/2)}
\end{aligned}
$$
이다($c_k$는 $f - U_\infty$의 계수).

**(2)와 (3).** *줄이기.* $u$가 해인 것은 정확히 $w = u - G$가 열원 $F - \partial_tG + \operatorname{lap}G$, 경계 온도 $0$, 처음 온도 $f - G(\cdot, 0)$인 문제의 해라는 것이다. 새 열원도 $\mathbb{R}^n \times \mathbb{R}$에서 매끄럽고 새 처음 온도는 $\partial\Omega$에서 $0$이다. 새 처음 온도의 열흐름을 더 빼면 처음 온도도 $0$이 된다. 그러므로 매끄러운 $F$에 대하여, $\overline{\Omega} \times [0, \infty)$에서 연속이고 포물 경계에서 $0$이며 열원이 $F$인 해 $v$를 만들고, 그 계수가
$$
v_k(t) = \int_0^te^{-\lambda_k(t-s)}F_k(s)\,ds
$$
임을 보이면 된다.

*만들기.* 매끄러운 $q : \mathbb{R}^n \to \mathbb{R}$에 대하여 $\mathsf{N}q : \overline{\Omega} \to \mathbb{R}$를 $-\operatorname{lap}w = q$이고 $\partial\Omega$에서 $0$인 연속함수 $w$라 하자(푸아송 항목의 (2)). 하나뿐이므로 $\mathsf{N}$은 선형이다. $\Omega$가 너비 $d$인 띠에 들면, 푸아송 항목의 (3)과 [[weak-maximum-principle-for-weak-solutions|약한 해의 비교 원리]]의 (4)에 의해
$$
|\mathsf{N}q| \le \frac{d^2}{8}\sup_\Omega|q|
$$
이다. $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$인 $q$의 열흐름의 시각 $t$에서의 값을 $\mathsf{E}(t)q$로 쓴다. $|\mathsf{E}(t)q| \le \max|q|$이다. $F(t) = F(\cdot, t)$, $F'(t) = \partial_tF(\cdot, t)$로 쓰고
$$
\begin{aligned}
&v(x, t) = (\mathsf{N}F(t))(x) \\
&\quad - \bigl(\mathsf{E}(t)\mathsf{N}F(0)\bigr)(x) \\
&\quad - \int_0^t \bigl(\mathsf{E}(t - s)\mathsf{N}F'(s)\bigr)(x)\,ds
\end{aligned}
$$
로 둔다.

*연속.* $F$는 콤팩트 집합 $\overline{\Omega} \times [0, T]$에서 고르게 연속이므로([[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]), $t' \to t$이면 $\sup_\Omega|F(t') - F(t)| \to 0$이고 $\mathsf{N}F(t') \to \mathsf{N}F(t)$는 $\overline{\Omega}$에서 고르다. 따라서 첫 항은 $(x, t)$에 대해 연속이고, 둘째 항은 열흐름이므로 연속이다. $\mathsf{N}F'(s)$도 $s$에 대해 고르게 변하고
$$
\begin{aligned}
&|(\mathsf{E}(r)q)(x) - (\mathsf{E}(r')q')(x')| \\
&\ \le \max|q - q'| \\
&\quad + |(\mathsf{E}(r)q')(x) - (\mathsf{E}(r')q')(x')|
\end{aligned}
$$
이므로 피적분함수는 $x \in \overline{\Omega}$, $0 \le s \le t$에서 $(x, t, s)$의 연속함수이다. $s = t\sigma$로 바꾸면 셋째 항은 $t\int_0^1(\cdots)\,d\sigma$이고 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에 의해 연속이다. 세 항은 $\partial\Omega$에서 $0$이고, $t = 0$에서 $v = \mathsf{N}F(0) - \mathsf{N}F(0) = 0$이다.

*계수.* $w = \mathsf{N}q$는 약한 해이므로 $\lambda_k\langle J_\Omega w, e_k \rangle = \langle \mathsf{D}J_\Omega w, \mathsf{D}e_k \rangle = \langle J_\Omega q, e_k \rangle$이다. $\mathsf{E}(t)$는 계수에 $e^{-\lambda_kt}$를 곱한다. $U_k$가 유계이고 연속이므로 $s$와 $x$의 적분의 순서를 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)과 (2)로 바꿀 수 있고, $F'(s)$의 계수는 $F_k'(s)$이다. 따라서
$$
\begin{aligned}
&\lambda_kv_k(t) = F_k(t) - e^{-\lambda_kt}F_k(0) \\
&\quad - \int_0^t e^{-\lambda_k(t-s)}F_k'(s)\,ds \\
&= \lambda_k\int_0^t e^{-\lambda_k(t-s)}F_k(s)\,ds
\end{aligned}
$$
이다. 둘째 등식은 부분적분이다. 그러므로 $v_k$는 위의 것이고 $v_k' = -\lambda_kv_k + F_k$이다.

*방정식.* $T > 0$이고 $\varphi$가 $\Omega \times (0, T)$의 [[square-integrable-functions-on-an-open-set|시험함수]]라 하자. $\varphi_k(t) = \int_\Omega\varphi(\cdot, t)U_k$로 쓰면 $\partial_t\varphi$의 계수는 $\varphi_k'$이고, $\operatorname{lap}\varphi$의 계수는 $-\lambda_k\varphi_k$이다(고유함수의 크기 항목의 (3)의 증명). [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (2)에 의해 $0 < t < T$에서
$$
\begin{aligned}
&\int_\Omega \bigl(v(\partial_t\varphi + \operatorname{lap}\varphi) + F\varphi\bigr)\,dx \\
&\ = \sum_{k=1}^{\infty} \bigl(v_k\varphi_k' - \lambda_kv_k\varphi_k + F_k\varphi_k\bigr) \\
&\ = \sum_{k=1}^{\infty} (v_k\varphi_k)'
\end{aligned}
$$
이다. 그 항목의 (3)에 의해 $|\varphi_k'(t)|$, $\lambda_k|\varphi_k(t)|$, $|\varphi_k(t)|$는 $t$와 무관한 상수에 $\lambda_k^{-n}$을 곱한 것 이하이고(편도함수들이 유계이므로), $|v_k|$와 $|F_k|$는 $[0, T]$에서 $k$와 무관한 상수 이하이다. 따라서 급수는 $t$에 대해 고르게 수렴하고 항마다 적분할 수 있다. $\varphi_k$는 $0$과 $T$의 가까이에서 $0$이므로 $\int_0^T(v_k\varphi_k)' = 0$이고
$$
\begin{aligned}
&\int_{\Omega \times (0, T)} \bigl(v(\partial_t\varphi + \operatorname{lap}\varphi) \\
&\qquad\qquad + F\varphi\bigr) = 0
\end{aligned}
$$
이다. $v$는 연속이고 $F$는 매끄러우므로 [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (1)에 의해 $v$는 $\Omega \times (0, T)$에서 매끄러운 해이다. $T$는 아무 양수이다.

(3)은 처음 온도 $f$의 열흐름의 계수 $e^{-\lambda_kt}\langle J_\Omega f, e_k \rangle$을 더한 것이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 한 끝이 데워지는 막대]
$\Omega = (0, 1)$이고 처음 온도는 $0$, 왼쪽 끝은 $0$, 오른쪽 끝은 $t$로 올라갑니다. 열원은 없습니다.

*첫째.* 자료가 시각에 따르므로 정상해가 없습니다. *둘째.* 두 끝을 잇는 $G(x, t) = xt$를 뺍니다. $w = u - xt$는 경계에서 $0$, 처음 온도가 $0$이고 열원은 $-\partial_tG + \partial_1\partial_1G = -x$입니다.

이 열원은 시각에 따르지 않으므로 *첫째 걸음으로 돌아갑니다*. $-U_\infty'' = -x$이고 양 끝에서 $0$인 함수는 $U_\infty(x) = \dfrac{x^3 - x}{6}$입니다. *셋째.* 남은 것은 $\dfrac{x - x^3}{6}$의 열흐름이고, 그 사인 계수는 부분적분을 거듭해 $\dfrac{2(-1)^{k+1}}{k^3\pi^3}$입니다. 모으면
$$
\begin{aligned}
&u(x, t) = xt - \frac{x - x^3}{6} \\
&\quad + \sum_{k=1}^{\infty} \frac{2(-1)^{k+1}}{k^3\pi^3}e^{-k^2\pi^2t} \\
&\qquad\quad \cdot \sin(k\pi x)
\end{aligned}
$$
입니다. $t = 0$에서 셋째 항이 둘째 항을 지웁니다. 시간이 지나면 온도는 직선 $xt$보다 $(x - x^3)/6$만큼 뒤처진 채로 함께 올라갑니다. $x = \frac{1}{2}$에서 뒤처짐은 $\frac{1}{16}$이고, $t = 0.1$에서 $u = 0.01154$입니다.
:::

:::example[공명은 일어나지 않는다]
열원이 첫 고유함수의 모양으로 $F(x, t) = \cos(\omega t)U_1(x)$이고 $f = 0$, $g = 0$이라 합시다. 셋째 걸음에서 $k = 1$인 방정식 $v_1' = -\lambda_1v_1 + \cos(\omega t)$만 남습니다. 처음 값이 $0$인 해 $v_1$로 만든 $v_1(t)U_1(x)$를 넣어 보면 문제의 해이고
$$
\begin{aligned}
v_1(t) &= \frac{\lambda_1\cos(\omega t) + \omega\sin(\omega t)}{\lambda_1^2 + \omega^2} \\
&\quad - \frac{\lambda_1e^{-\lambda_1t}}{\lambda_1^2 + \omega^2}
\end{aligned}
$$
입니다. 크기는 언제나 $2/\sqrt{\lambda_1^2 + \omega^2}$ 이하입니다. 진동하는 막의 방정식에서는 알맞은 진동수의 힘이 진폭을 한없이 키우지만, 열방정식에서는 $\lambda_k > 0$인 감쇠가 모든 진동수에서 이깁니다.
:::

:::counterexample[처음 온도와 경계 온도가 맞지 않을 때]
$\Omega = (0, 1)$, $F = 0$, $f = 0$이고 양 끝의 온도를 $t > 0$에서 $1$로 둡시다. 닫힌 구간에서 처음 시각까지 연속인 해는 없습니다. $(0, 0)$에서의 값이 $0$이면서 $1$이어야 하기 때문입니다. 첫째 걸음을 형식대로 하면 $U_\infty = 1$을 빼고 처음 온도 $-1$의 열흐름을 구하게 됩니다. 이 열흐름은 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 (5)의 뜻으로 있고, $u = 1 + z$는 $t > 0$에서 매끄럽고 끝에서 $1$이며 처음 시각에는 제곱평균의 뜻으로 $0$입니다. 절차는 쓸 수 있지만 답의 뜻이 달라집니다.
:::

## 확인 질문

:::check[둘째 걸음에서 G 대신 경계에서 같은 값을 갖는 다른 매끄러운 함수를 고르면 답이 달라지나요?]
달라지지 않습니다. 처음 온도와 경계 온도와 열원이 같은 원래 문제의 해가 하나뿐이기 때문입니다. 중간의 열원과 급수는 달라지지만 더하면 같습니다. 계산하기 좋은 $G$, 이를테면 $\operatorname{lap}G = 0$인 것을 고르면 됩니다.
:::

:::check[열원 F 가 시각에 따르지 않고 f = 0, g = 0 이면 (3)에서 계수는 무엇이고 어디로 가나요?]
$F_k(1 - e^{-\lambda_kt})/\lambda_k$입니다. $t \to \infty$에서 $F_k/\lambda_k$, 곧 $-\operatorname{lap}U_\infty = F$인 정상해의 계수로 갑니다. 이 급수에 (1)을 쓰면 수렴이 $\overline{\Omega}$에서 고르고 지수적으로 빠르다는 것까지 알 수 있습니다.
:::
