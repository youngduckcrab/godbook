---
title: 최소최대 원리와 영역의 단조성
title_en: The Min–Max Principle and Domain Monotonicity
aliases: [쿠랑–피셔 최소최대 원리, 푸앵카레 원리, 영역 단조성, 고윳값의 비교, min-max principle, Poincaré principle, domain monotonicity, Courant–Fischer]
kind: theorem
field: partial-differential-equations
msc: ["35P15", "49R05", "47A75"]
level: undergrad
summary: "k번째 고윳값은, k차원 부분공간마다 몫의 가장 큰 값을 잡고 그 가운데 가장 작은 것을 고른 수이다. 그래서 영역이 커지면 디리클레 고윳값은 커지지 않고, 계수가 커지면 작아지지 않는다. 안팎의 정육면체와 견주어 k번째 고윳값이 k 의 2/n 제곱과 같은 빠르기로 커진다는 것을 셈한 상수로 보인다."
requires: [eigenvalues-of-a-compactly-embedded-form, open-set-in-metric-space, dirichlet-eigenvalues-of-a-bounded-open-set, dimension-over-a-field, integral-on-an-open-set, multiplication-operators-on-l2-of-an-open-set, rellich-theorem, norms-on-finite-dimensional-spaces, zero-extension-and-zero-on-a-ball, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 9, 식 (9.2) (p.52)와 증명 (pp.52–53)"
    checked: original
    note: "(1)이 이 식이다. 출처는 j = 2 에서 증명하고 더 큰 j 는 연습문제로 둔다. 이 항목은 모든 k 에서 증명하고, 공간이 유한차원인 경우도 함께 다룬다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 10, Theorem 10.2 (p.59)"
    checked: original
    note: "출처의 유계 영역 Ω̃ ⊂ Ω 에 대한 부등식 λ_j ≤ λ̃_j 가 (3)의 (i)이다. 증명도 영 연장으로 시험 부분공간을 옮기는 같은 길이다. 이 항목은 연결을 가정하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
[[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 가정을 만족하는 힐베르트 공간 $V$, $H$와 단사인 콤팩트 작용소 $\iota : V \to H$, 대칭인 형식 $a$를 줄여서 **짝** $(V, a, \iota)$라 하자. $I$와 $(\lambda_k)_{k \in I}$는 그 항목의 첨수 집합과 고윳값의 목록이다. $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이고, $\lambda_k(\Omega)$와 $\lambda_k(W)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 것이다.

1. (최소최대 원리) $k \in I$라 하자. $V$의 [[dimension-over-a-field|차원]]이 $k$인 부분공간 $E$마다 $v \in E$, $v \ne 0$에서 $a(v, v)/\lVert \iota v \rVert_H^2$의 최댓값 $\rho(E)$가 있고, 그런 $E$ 전체에서 $\rho(E)$의 최솟값이 있으며
   $$
   \begin{aligned}
   &\lambda_k = \min_{\dim E = k}\ \rho(E), \\
   &\rho(E) = \max_{v \in E,\ v \ne 0}\frac{a(v, v)}{\lVert \iota v \rVert_H^2}
   \end{aligned}
   $$
   이다. 최솟값은 고유계 $(e_k)_{k \in I}$의 $e_1, \dots, e_k$의 생성에서 나온다.
2. (비교) $(V, a, \iota)$와 $(V', a', \iota')$이 짝이고 $(\lambda_k)_{k \in I}$, $(\lambda_k')_{k \in I'}$이 그 목록이라 하자. 선형사상 $S : V \to V'$이 모든 $v \in V$에서
   $$
   \begin{gathered}
   a'(Sv, Sv) \le a(v, v), \\
   \lVert \iota'Sv \rVert \ge \lVert \iota v \rVert
   \end{gathered}
   $$
   를 만족하면, $I \subseteq I'$이고 모든 $k \in I$에서 $\lambda_k' \le \lambda_k$이다.
3. (영역의 단조성)
   - (i) $\Omega \subseteq \Omega'$이고 $\Omega'$이 유계 열린집합이면 모든 자연수 $k$에서 $\lambda_k(\Omega') \le \lambda_k(\Omega)$이다.
   - (ii) $W \ne \{0\}$이 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이면 $\lambda_k(W)$가 정해지는 모든 $k$에서 $\lambda_k(\Omega) \le \lambda_k(W)$이다.
4. (계수의 단조성) $\gamma : \Omega \to \mathbb{R}$가 [[integral-on-an-open-set|상자마다 적분가능]]하고 실수 $c$, $C$가 있어 $0 < c \le \gamma \le C$라 하자. $\mathbf{H}^1_0(\Omega)$, 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$와 형식
   $$
   a_\gamma(v, u) = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{M}_\gamma\mathsf{D}_ju \rangle
   $$
   는 짝을 이룬다. $\mathsf{M}_\gamma$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]이다. 그 고윳값의 목록을 $(\lambda_k(\Omega; \gamma))$로 쓰자. $\gamma_1$, $\gamma_2$가 $\gamma$와 같은 종류의 함수이고 $\gamma_1 \le \gamma_2$이면 모든 $k$에서 $\lambda_k(\Omega; \gamma_1) \le \lambda_k(\Omega; \gamma_2)$이다. 특히 $c\,\lambda_k(\Omega) \le \lambda_k(\Omega; \gamma) \le C\,\lambda_k(\Omega)$이다.
5. (커지는 빠르기) $\Omega$가 변의 길이가 모두 $L$인 열린 상자에 포함되고, 변의 길이가 모두 $\ell$인 열린 상자를 포함한다고 하자. 모든 자연수 $k$에서
   $$
   \frac{\pi^2}{4L^2}\,k^{2/n} \le \lambda_k(\Omega) \le \frac{4n\pi^2}{\ell^2}\,k^{2/n}
   $$
   이다.
:::

:::english
Call Hilbert spaces $V$, $H$, an injective compact operator $\iota : V \to H$ and a symmetric form $a$ satisfying the hypotheses of the theorem on eigenvalues of a compactly embedded form, for short, a **pair** $(V, a, \iota)$, with index set $I$ and list of eigenvalues $(\lambda_k)_{k \in I}$. Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^n$.

1. (**Min–max principle**) Let $k \in I$. For every $k$-dimensional subspace $E$ of $V$ the quotient $a(v, v)/\lVert \iota v \rVert_H^2$, $v \in E$, $v \ne 0$, has a maximum $\rho(E)$; over all such $E$ the numbers $\rho(E)$ have a minimum, and
   $$
   \begin{aligned}
   &\lambda_k = \min_{\dim E = k}\ \rho(E), \\
   &\rho(E) = \max_{v \in E,\ v \ne 0}\frac{a(v, v)}{\lVert \iota v \rVert_H^2}.
   \end{aligned}
   $$
   The minimum is attained at the span of $e_1, \dots, e_k$ for an eigensystem $(e_k)_{k \in I}$.
2. (Comparison) Let $(V, a, \iota)$ and $(V', a', \iota')$ be pairs with lists $(\lambda_k)_{k \in I}$ and $(\lambda_k')_{k \in I'}$. If a linear map $S : V \to V'$ satisfies, for every $v \in V$,
   $$
   \begin{gathered}
   a'(Sv, Sv) \le a(v, v), \\
   \lVert \iota'Sv \rVert \ge \lVert \iota v \rVert,
   \end{gathered}
   $$
   then $I \subseteq I'$ and $\lambda_k' \le \lambda_k$ for every $k \in I$.
3. (**Domain monotonicity**)
   - (i) If $\Omega \subseteq \Omega'$ and $\Omega'$ is a bounded open set, then $\lambda_k(\Omega') \le \lambda_k(\Omega)$ for every natural number $k$.
   - (ii) If $W \ne \{0\}$ is a closed subspace of $\mathbf{H}^1_0(\Omega)$, then $\lambda_k(\Omega) \le \lambda_k(W)$ for every $k$ for which $\lambda_k(W)$ is defined.
4. (Monotonicity in the coefficient) Let $\gamma : \Omega \to \mathbb{R}$ be integrable on every box with $0 < c \le \gamma \le C$ for real $c$, $C$. Then $\mathbf{H}^1_0(\Omega)$, the inclusion $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$ and the form
   $$
   a_\gamma(v, u) = \sum_{j=1}^{n}\langle \mathsf{D}_jv, \mathsf{M}_\gamma\mathsf{D}_ju \rangle
   $$
   are a pair. Write $(\lambda_k(\Omega; \gamma))$ for its list. If $\gamma_1$ and $\gamma_2$ are functions of the same kind and $\gamma_1 \le \gamma_2$, then $\lambda_k(\Omega; \gamma_1) \le \lambda_k(\Omega; \gamma_2)$ for every $k$. In particular $c\,\lambda_k(\Omega) \le \lambda_k(\Omega; \gamma) \le C\,\lambda_k(\Omega)$.
5. (Rate of growth) Suppose $\Omega$ is contained in an open box all of whose sides have length $L$ and contains an open box all of whose sides have length $\ell$. For every natural number $k$
   $$
   \frac{\pi^2}{4L^2}\,k^{2/n} \le \lambda_k(\Omega) \le \frac{4n\pi^2}{\ell^2}\,k^{2/n}.
   $$
:::

## 직관

첫째 고윳값은 몫의 최솟값이므로, 아무 모양이나 하나 넣어 보면 위에서 누르는 어림이 나옵니다. 둘째 고윳값을 $e_1$과 직교하는 것 가운데의 최솟값으로 적으면 $e_1$을 알아야 해서 쓰기 불편합니다. 최소최대 원리는 고유벡터를 모르는 채로 쓸 수 있는 식입니다. 일차독립인 모양을 $k$개 골라 그 일차결합 전체에서 몫이 가장 큰 경우를 재면, 그 수는 언제나 $\lambda_k$ 이상입니다.

영역이 커지면 고를 수 있는 모양이 늘어납니다. 작은 영역의 모양은 바깥을 $0$으로 채우면 큰 영역의 모양이 되기 때문입니다. 후보가 늘어난 최솟값은 커질 수 없습니다. 작은 북을 품는 큰 북의 소리는 작은 북의 소리보다 높지 않다는 것이 (3)의 (i)입니다. 경계에서 $0$이라는 조건이 이 논증의 전부를 떠받칩니다.

(5)는 영역의 자세한 모양을 몰라도 성립합니다. 바깥의 상자는 고윳값을 아래에서 받치고 안쪽의 상자는 위에서 누르는데, 상자의 고윳값은 셀 수 있습니다. 두 상수는 서로 많이 다르지만 $k$가 나타나는 모양은 같습니다.

## 증명

:::idea
차원이 $k$인 부분공간에는 $e_1, \dots, e_{k-1}$과 모두 직교하는 $0$이 아닌 벡터가 있습니다. 그 벡터의 몫은 $\lambda_k$ 이상입니다. 비교는 $S$가 $k$차원 부분공간을 $k$차원 부분공간으로 옮긴다는 데서 나옵니다. (5)의 아래 어림에는 [[rellich-theorem|렐리히 정리]]의 유한 계수 작용소 $P_N$을 씁니다.
:::

:::hint
미지수가 $k$개이고 식이 $k - 1$개인 일차 연립방정식에는 $0$이 아닌 해가 있습니다.
:::

:::hint
$N^n < k$이면 $e_1, \dots, e_k$의 생성에서 $P_N$이 $0$으로 보내는 $0$이 아닌 벡터를 찾을 수 있습니다.
:::

:::proof
**1의 증명.** $(e_k)_{k \in I}$를 고유계, $c_j(v) = \langle \iota v, \iota e_j \rangle_H$라 하자. $E$가 차원이 $k$인 부분공간이라 하자. $E$에서 $\lVert \iota v \rVert_H$는 $\iota$가 단사이므로 노름이고, 유한차원 공간의 단위 구면은 콤팩트이며 $a(v, v)$는 연속이므로([[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]), $\lVert \iota v \rVert_H = 1$인 $v \in E$에서 $a(v, v)$의 최댓값이 있다. 몫은 $v$를 $0$이 아닌 수로 곱해도 변하지 않으므로 이것이 $\rho(E)$이다.

$v$를 $(c_1(v), \dots, c_{k-1}(v))$로 보내는 선형사상 $E \to \mathbb{R}^{k-1}$은 단사가 아니므로 $c_1(v) = \dots = c_{k-1}(v) = 0$이고 $v \ne 0$인 $v \in E$가 있다. [[eigenvalues-of-a-compactly-embedded-form|콤팩트하게 들어가는 공간의 고윳값]]의 (5)의 (i)에 의해 $a(v, v) \ge \lambda_k\lVert \iota v \rVert_H^2$이므로 $\rho(E) \ge \lambda_k$이다. $E_0$이 $e_1, \dots, e_k$의 생성이면 $\dim E_0 = k$이고, 같은 번호의 (ii)에 의해 $\rho(E_0) \le \lambda_k$이다. 따라서 $\rho(E_0) = \lambda_k$이고 이것이 최솟값이다.

**2의 증명.** $v \ne 0$이면 $\lVert \iota'Sv \rVert \ge \lVert \iota v \rVert > 0$이므로 $S$는 단사이다. 따라서 $\dim V \le \dim V'$이고 $I \subseteq I'$이다. $k \in I$이고 $E$가 $V$의 차원이 $k$인 부분공간이면 $S(E)$는 $V'$의 차원이 $k$인 부분공간이고, 모든 $v \in E$, $v \ne 0$에서
$$
\frac{a'(Sv, Sv)}{\lVert \iota'Sv \rVert^2} \le \frac{a(v, v)}{\lVert \iota v \rVert^2}
$$
이다. 분자 $a(v, v)$가 $0$ 이상이기 때문이다. 따라서 $\lambda_k' \le \rho(S(E)) \le \rho(E)$이고, $\rho(E) = \lambda_k$인 $E$를 잡으면 된다.

**3의 증명.** (i) $S = \operatorname{ext}_{\Omega'}$을 $\mathbf{H}^1_0(\Omega)$에서 $\mathbf{H}^1_0(\Omega')$으로 가는 사상으로 본다. [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)과 영 연장이 내적을 보존한다는 것에 의해 $\lVert Sv \rVert = \lVert v \rVert$, $\lVert \mathsf{D}(Sv) \rVert = \lVert \mathsf{D}v \rVert$이므로 (2)를 쓸 수 있다. (ii)는 포함사상 $W \to \mathbf{H}^1_0(\Omega)$를 $S$로 잡은 것이다.

**4의 증명.** [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (1)에 의해 $a_\gamma$는 대칭이고 $|a_\gamma(v, u)| \le C\lVert \mathsf{D}v \rVert\lVert \mathsf{D}u \rVert$이며, 그 (3)에 의해 $a_\gamma(v, v) \ge c\lVert \mathsf{D}v \rVert^2$이다. 나머지 가정은 유계 열린집합의 디리클레 고윳값의 (1)에서 확인한 것과 같으므로 짝을 이룬다. $\gamma_1 \le \gamma_2$이면 $\mathsf{M}_{\gamma_2} - \mathsf{M}_{\gamma_1} = \mathsf{M}_{\gamma_2 - \gamma_1}$이고 그 (3)에 의해 $a_{\gamma_1}(v, v) \le a_{\gamma_2}(v, v)$이다. $S$를 $\mathbf{H}^1_0(\Omega)$의 항등사상으로 잡아 (2)를 쓴다. 상수 $c$에 대하여 $a_c = c\,a_1$이므로 $\lambda_k(\Omega; c) = c\,\lambda_k(\Omega)$이고, 마지막 문장은 $c \le \gamma \le C$에서 나온다.

**5의 증명.** *아래 어림.* $\Omega \subseteq Q$이고 $Q$의 변의 길이가 모두 $L$이라 하자. $k = 1$이면 유계 열린집합의 디리클레 고윳값의 (3)에 의해 $\lambda_1(\Omega) \ge n\pi^2/L^2$이다. $k \ge 2$라 하고 $N$을 $N^n < k$인 가장 큰 자연수라 하자. $(N + 1)^n \ge k$이고 $N \ge 1$이므로
$$
N \ge \tfrac12(N + 1) \ge \tfrac12k^{1/n}
$$
이다. $P_N$을 $Q$에 대한 [[rellich-theorem|렐리히 정리]]의 (2)의 (ii)의 작용소라 하고, $E$를 $\lambda_1(\Omega), \dots, \lambda_k(\Omega)$의 고유벡터 $e_1, \dots, e_k$의 생성이라 하자. $v$를 $P_N(\operatorname{ext}_Qv)$로 보내는 $E$ 위의 선형사상은 상의 차원이 $N^n$ 이하이므로 단사가 아니고, $P_N(\operatorname{ext}_Qv) = 0$인 $v \in E$, $v \ne 0$이 있다. 그러면
$$
\begin{aligned}
\lVert v \rVert^2 &= \lVert \operatorname{ext}_Qv - P_N(\operatorname{ext}_Qv) \rVert^2 \\
&\le \frac{L^2}{\pi^2N^2}\lVert \mathsf{D}v \rVert^2 \\
&\le \frac{L^2}{\pi^2N^2}\lambda_k(\Omega)\lVert v \rVert^2
\end{aligned}
$$
이다. 마지막은 콤팩트하게 들어가는 공간의 고윳값의 (5)의 (ii)이다. 따라서 $\lambda_k(\Omega) \ge \pi^2N^2/L^2 \ge \pi^2k^{2/n}/(4L^2)$이다.

*위 어림.* $\Omega$에 포함되는 열린 상자의 변의 길이가 모두 $\ell$이라 하고, $N$을 $N^n \ge k$인 가장 작은 자연수라 하자. $N = 1$이거나 $(N - 1)^n < k$이므로 $N < k^{1/n} + 1 \le 2k^{1/n}$이다. 모든 $m_j$가 $N$ 이하인 자연수의 열 $m$은 $N^n$개, 곧 $k$개 이상이고, 거기서 $\pi^2\sum_jm_j^2/\ell^2 \le n\pi^2N^2/\ell^2$이다. (3)의 (i)과 유계 열린집합의 디리클레 고윳값의 (5)의 (iii), (2)에 의해
$$
\lambda_k(\Omega) \le \frac{n\pi^2N^2}{\ell^2} \le \frac{4n\pi^2}{\ell^2}\,k^{2/n}
$$
이다.
:::

## 예시와 반례

:::example[원판을 정사각형으로 끼우기]
$B = B(0, 1) \subseteq \mathbb{R}^2$은 변의 길이가 $2$인 정사각형에 포함되고 변의 길이가 $\sqrt2$인 정사각형을 포함합니다. (3)의 (i)과 상자의 목록에 의해 $\frac{\pi^2}{2} \le \lambda_1(B) \le \pi^2$, 곧 $\lambda_1(B)$는 $4.93$과 $9.87$ 사이입니다. 둘째 고윳값은 $\frac{5\pi^2}{4}$과 $\frac{5\pi^2}{2}$, 곧 $12.33$과 $24.68$ 사이입니다. 실제 값은 $j_{0,1}^2$이 약 $5.78$, $j_{1,1}^2$이 약 $14.68$입니다.
:::

:::example[시험 모양 하나로 위에서 누르기]
같은 원판에서 $v$가 $1 - \lVert x \rVert^2$이 주는 원소이면 $\lVert \mathsf{D}v \rVert^2 = 2\pi$이고 $\lVert v \rVert^2 = \frac{\pi}{3}$입니다. (1)에서 $k = 1$로 두면 $\lambda_1(B) \le 6$이 나옵니다. 위의 정사각형보다 훨씬 좋은 어림입니다.
:::

:::counterexample[작아졌는데 고윳값이 그대로인 경우]
(3)의 (i)의 부등호를 늘 $<$로 바꿀 수는 없습니다. $\Omega = (0, 1)$이고 $\Omega' = (0, 1) \cup (2, 3)$이면 $\lambda_1(\Omega) = \lambda_1(\Omega') = \pi^2$입니다. 또 $n \ge 2$일 때 $\Omega'$에서 한 점 $p$를 뺀 것을 $\Omega$라 하면, [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 영 연장은 $\mathbf{H}^1_0(\Omega)$를 $\mathbf{H}^1_0(\Omega')$ 전체로 보냅니다. 따라서 모든 $k$에서 $\lambda_k(\Omega) = \lambda_k(\Omega')$입니다.
:::

## 확인 질문

:::check[구간 (0, 1)에서 (5)의 두 어림은 얼마나 정확한가?]
$n = 1$, $L = \ell = 1$이면 (5)는 $\frac{\pi^2k^2}{4} \le \lambda_k \le 4\pi^2k^2$입니다. 실제 값은 $\pi^2k^2$이므로 양쪽 모두 네 배만큼 벌어집니다. $k$에 대한 제곱의 빠르기는 맞습니다.
:::

:::check[막의 팽팽함 γ 를 두 배로 하면 고윳값은 어떻게 되는가?]
모든 $v$에서 $a_{2\gamma}(v, v) = 2a_\gamma(v, v)$이므로 (1)에 의해 모든 고윳값이 정확히 두 배가 됩니다. 일부에서만 $\gamma$를 키우면 (4)에 의해 작아지지는 않지만, 얼마나 커지는지는 이 항목의 식만으로 정해지지 않습니다.
:::
