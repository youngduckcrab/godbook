---
title: E₄, E₆ 의 영점과 특별한 값
title_en: Zeros and Special Values of E₄ and E₆
aliases: [𝐄₄ 의 영점, 𝐄₆ 의 영점, 무게 12 인 형식의 영점, zeros of E4 and E6]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "𝐄₄ 는 ρ 와 동치인 점에서만, 𝐄₆ 은 i 와 동치인 점에서만 0 이고, 영점의 중복도는 모두 1 이다. 이것으로 𝐄₈, 𝐄₁₀, 𝐄₁₄ 의 영점도 정해진다. 무게 12 인 형식은 𝚫 의 배수이거나, 상반평면의 궤도 하나에서만 0 이다."
requires: [zeros-of-holomorphic-functions, orbit-of-an-action, modular-group-is-a-free-product, upper-half-plane, equivalent-points-in-fundamental-domain, operations-on-q-expansions, modular-form, zeros-of-modular-forms-along-orbits, q-expansion-of-eisenstein-series, eisenstein-series-examples, modular-discriminant, modular-forms-of-small-weight, discriminant-from-e4-and-e6, e4-e6-generate-modular-forms, j-function, j-function-is-bijective-on-orbits, multiplicity-of-j, valence-formula]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, Theorem 3.5 와 Corollary 3.7 의 뒤 문단, p.11–13; 3.9절, Exercise 3.32 의 1, p.27"
    checked: original
    note: "(1)–(3)은 Theorem 3.5 의 공식을 작은 무게에 쓴 것이다. Corollary 3.7 의 뒤 문단에 𝐄₈, 𝐄₁₀ 에 해당하는 공간의 곱의 등식이 있다. Exercise 3.32 의 1 은 𝗃 와 𝗃 − 1728 의 차수를 ρ, i, 그 밖의 점에서 구하게 하는데, 𝗃 = 𝐄₄³/𝚫 와 𝗃 − 1728 = 𝐄₆²/𝚫 에서 (1)과 같은 내용이다. Exercise 3.32 의 3 에 𝐄₁₄ = 𝐄₄²𝐄₆ 이 있다. Corollary 3.7 의 뒤 문단은 무게 12 의 공간을 E₄³ 과 E₆² 으로도 적으며, (3)이 다루는 공간이다."
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms, Theorem 2.11 과 Corollary 2.15, p.17–18"
    checked: original
    note: "(1)은 Theorem 2.11 의 공식에서 나온다. 반례 '무게 8 에서 궤도를 마음대로 고르기'의 까닭인 공간이 1차원이라는 사실이 Corollary 2.15 에 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정규화한 아이젠슈타인 급수 $\mathbf{E}_k$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], $\mathbf{M}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]], $\operatorname{ord}_\infty$는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]], 함수 $\mathsf{j}$는 [[j-function|j-함수]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 궤도([[orbit-of-an-action|궤도]])는 군 $SL_2(\mathbb{Z})$([[modular-group-is-a-free-product|모듈러 군은 자유곱이다]])의 $\mathfrak{H}$ 위의 작용의 궤도, $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]], $e_{\mathcal{O}}$는 [[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 것이다. 영점의 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이다. $i$의 궤도를 $\mathcal{O}_i$, $\rho$의 궤도를 $\mathcal{O}_\rho$로 쓴다.

1. ($\mathbf{E}_4$와 $\mathbf{E}_6$) $\mathbf{E}_4$의 영점 전체의 집합은 $\mathcal{O}_\rho$이고 중복도는 모두 $1$이다. $\mathbf{E}_6$의 영점 전체의 집합은 $\mathcal{O}_i$이고 중복도는 모두 $1$이다.
2. ($\mathbf{E}_8$, $\mathbf{E}_{10}$, $\mathbf{E}_{14}$)
   - (i) $\mathbf{E}_8$의 영점 전체의 집합은 $\mathcal{O}_\rho$이고 중복도는 모두 $2$이다.
   - (ii) $\mathbf{E}_{10}$의 영점 전체의 집합은 $\mathcal{O}_i \cup \mathcal{O}_\rho$이고 중복도는 모두 $1$이다.
   - (iii) $\mathbf{E}_{14}$의 영점 전체의 집합은 $\mathcal{O}_i \cup \mathcal{O}_\rho$이고, 중복도는 $\mathcal{O}_i$의 점에서 $1$, $\mathcal{O}_\rho$의 점에서 $2$이다.
3. (무게 $12$) $f \in \mathbf{M}_{12}$가 영함수가 아니면 다음 가운데 정확히 하나가 성립한다.
   - (i) $f = \beta\,\mathbf{\Delta}$인 복소수 $\beta \ne 0$이 있다. 이때 $\operatorname{ord}_\infty(f) = 1$이고 $f$는 $\mathfrak{H}$에 영점을 갖지 않는다.
   - (ii) $f = \alpha\,(\mathbf{E}_4^3 - c\,\mathbf{\Delta})$인 복소수 $\alpha \ne 0$과 $c$가 있고 이 둘은 하나씩뿐이다. 이때 $\operatorname{ord}_\infty(f) = 0$이고, $f$의 영점 전체의 집합은 궤도 $\mathcal{O} = \{z \in \mathfrak{H} : \mathsf{j}(z) = c\}$이며 중복도는 모두 $e_{\mathcal{O}}$이다.
4. (특별한 값) $\mathbf{E}_4(i)$는 $1$보다 큰 실수이고 $\mathbf{E}_4(i)^3 = 1728\,\mathbf{\Delta}(i)$이다. $\mathbf{E}_6(\rho)$는 $0$이 아닌 실수이고 $\mathbf{E}_6(\rho)^2 = -1728\,\mathbf{\Delta}(\rho)$이다. $\mathbf{E}_4(\rho) = 0$이고 $\mathbf{E}_6(i) = 0$이다.
:::

:::english
The normalized Eisenstein series $\mathbf{E}_k$ are those of the entry on the $q$-expansion of Eisenstein series, $\mathbf{M}_k$ is that of the entry on modular forms and cusp forms, the function $\mathbf{\Delta}$ that of the entry on the modular discriminant, $\operatorname{ord}_\infty$ that of the entry on operations on $q$-expansions, and the function $\mathsf{j}$ that of the entry on the $\mathsf{j}$-function. The upper half-plane $\mathfrak{H}$ is that of the entry on it, an orbit is an orbit of the action of the group $SL_2(\mathbb{Z})$ on $\mathfrak{H}$, and $\rho = \exp(2\pi i/3)$ and $e_{\mathcal{O}}$ are those of the entries on equivalent points in the fundamental domain and on zeros of modular forms along orbits. Multiplicities of zeros are those of the entry on zeros of holomorphic functions. The orbit of $i$ is written $\mathcal{O}_i$ and the orbit of $\rho$ is written $\mathcal{O}_\rho$.

1. ($\mathbf{E}_4$ and $\mathbf{E}_6$) The set of all zeros of $\mathbf{E}_4$ is $\mathcal{O}_\rho$, and every multiplicity is $1$. The set of all zeros of $\mathbf{E}_6$ is $\mathcal{O}_i$, and every multiplicity is $1$.
2. ($\mathbf{E}_8$, $\mathbf{E}_{10}$, $\mathbf{E}_{14}$)
   - (i) The set of all zeros of $\mathbf{E}_8$ is $\mathcal{O}_\rho$, and every multiplicity is $2$.
   - (ii) The set of all zeros of $\mathbf{E}_{10}$ is $\mathcal{O}_i \cup \mathcal{O}_\rho$, and every multiplicity is $1$.
   - (iii) The set of all zeros of $\mathbf{E}_{14}$ is $\mathcal{O}_i \cup \mathcal{O}_\rho$; the multiplicity is $1$ at the points of $\mathcal{O}_i$ and $2$ at the points of $\mathcal{O}_\rho$.
3. (Weight $12$) If $f \in \mathbf{M}_{12}$ is not the zero function, exactly one of the following holds.
   - (i) $f = \beta\,\mathbf{\Delta}$ for some complex number $\beta \ne 0$. In this case $\operatorname{ord}_\infty(f) = 1$ and $f$ has no zero in $\mathfrak{H}$.
   - (ii) $f = \alpha\,(\mathbf{E}_4^3 - c\,\mathbf{\Delta})$ for some complex numbers $\alpha \ne 0$ and $c$, and there is only one choice of each. In this case $\operatorname{ord}_\infty(f) = 0$, the set of all zeros of $f$ is the orbit $\mathcal{O} = \{z \in \mathfrak{H} : \mathsf{j}(z) = c\}$, and every multiplicity is $e_{\mathcal{O}}$.
4. (Special values) $\mathbf{E}_4(i)$ is a real number greater than $1$ and $\mathbf{E}_4(i)^3 = 1728\,\mathbf{\Delta}(i)$. $\mathbf{E}_6(\rho)$ is a nonzero real number and $\mathbf{E}_6(\rho)^2 = -1728\,\mathbf{\Delta}(\rho)$. Moreover $\mathbf{E}_4(\rho) = 0$ and $\mathbf{E}_6(i) = 0$.
:::

## 직관

$\mathbf{E}_4(\rho) = 0$과 $\mathbf{E}_6(i) = 0$은 대칭에서 바로 나옵니다. $\rho$와 $i$를 고정하는 행렬이 형식의 무게와 맞지 않으면 그 점에서 값이 $0$일 수밖에 없습니다. 대칭만으로 알 수 없는 것은 다른 영점이 더 있는지입니다.

답은 [[valence-formula|영점의 개수 공식]]에서 나옵니다. 무게 $4$이면 영점의 몫을 모두 더해 $\frac{4}{12} = \frac{1}{3}$이어야 하는데, $\rho$에서 중복도 $1$인 영점이 벌써 $\frac{1}{3}$을 차지합니다. 다른 영점이 들어갈 자리가 없습니다. 무게 $6$이면 전체가 $\frac{1}{2}$이고 $i$가 그것을 다 씁니다.

무게 $12$에서는 처음으로 자리가 하나 생깁니다. 전체가 $1$이므로 영점 하나를 어디든 놓을 수 있습니다. $\infty$에 놓으면 $\mathbf{\Delta}$이고, $\mathfrak{H}$의 궤도에 놓으면 $\mathbf{E}_4^3 - c\,\mathbf{\Delta}$입니다. $c$를 바꾸면 영점이 모든 궤도를 한 번씩 지납니다.

## 증명

:::idea
(1)은 이미 아는 영점 하나가 개수 공식의 오른쪽을 다 채운다는 것이다. (2)는 곱의 등식 $\mathbf{E}_8 = \mathbf{E}_4^2$ 따위로, (3)은 기저 $\mathbf{\Delta}$, $\mathbf{E}_4^3$으로 얻는다.
:::

:::hint
[[valence-formula|영점의 개수 공식]]의 왼쪽은 $0$ 이상인 수들의 합이다. 한 항이 오른쪽과 같으면 나머지 항은 모두 $0$이다.
:::

:::proof
**1의 증명.** $\mathbf{E}_4 \in \mathbf{M}_4$는 영함수가 아니고 $\mathbf{E}_4(\rho) = 0$이다([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (4)). 따라서 $\operatorname{ord}_\rho(\mathbf{E}_4) \ge 1$이고, [[valence-formula|영점의 개수 공식]]의 (2)에서
$$
\begin{aligned}
\frac{1}{3} &\le \frac{1}{3}\operatorname{ord}_\rho(\mathbf{E}_4) \\
&\le \frac{4}{12} = \frac{1}{3}
\end{aligned}
$$
이다. 그러므로 $\operatorname{ord}_\rho(\mathbf{E}_4) = 1$이고, 공식의 왼쪽의 다른 항은 모두 $0$이다. 곧 $\mathcal{O}_\rho$ 밖에는 영점이 없다. 중복도는 궤도에서 일정하므로([[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 (1)) $\mathcal{O}_\rho$의 모든 점에서 $1$이다. $\mathbf{E}_6 \in \mathbf{M}_6$은 $\mathbf{E}_6(i) = 0$이고 공식의 오른쪽이 $\frac{6}{12} = \frac{1}{2}$이므로, 같은 논법으로 $\operatorname{ord}_i(\mathbf{E}_6) = 1$이고 $\mathcal{O}_i$ 밖에는 영점이 없다.

**2의 증명.** [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (6)에 의해 $\mathbf{E}_8 = \mathbf{E}_4^2$, $\mathbf{E}_{10} = \mathbf{E}_4\mathbf{E}_6$, $\mathbf{E}_{14} = \mathbf{E}_4^2\mathbf{E}_6$이다. 곱의 차수는 차수의 합이므로([[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 (2)) (1)에서 나온다. $\mathcal{O}_i$와 $\mathcal{O}_\rho$는 서로 다른 궤도여서([[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (5)) 만나지 않는다.

**3의 증명.** [[e4-e6-generate-modular-forms|E₄ 와 E₆ 이 만드는 기저]]의 (4)를 $m = 1$로 쓰면 $f = \beta\,\mathbf{\Delta} + \alpha\,\mathbf{E}_4^3$인 복소수 $\alpha$, $\beta$가 있고 하나씩뿐이며 $\alpha = f(\infty)$이다.

$\alpha = 0$이면 $f$가 영함수가 아니므로 $\beta \ne 0$이고 $f = \beta\,\mathbf{\Delta}$이다. $\operatorname{ord}_\infty(\mathbf{\Delta}) = 1$이고 $\mathbf{\Delta}$에는 영점이 없으므로([[modular-discriminant|모듈러 판별식]]의 (1)과 (2)) (i)이 성립한다. $f(\infty) = 0$이므로 (ii)는 성립하지 않는다.

$\alpha \ne 0$이면 $c = -\beta/\alpha$로 두어 $f = \alpha\,(\mathbf{E}_4^3 - c\,\mathbf{\Delta})$이다. $\alpha$와 $\beta$가 하나씩뿐이므로 $\alpha$와 $c$도 그렇다. $f(\infty) = \alpha \ne 0$이므로 $\operatorname{ord}_\infty(f) = 0$이고 (i)은 성립하지 않는다. 영점과 중복도는 [[multiplicity-of-j|j − c 의 영점의 중복도]]의 (3)에서 나온다.

**4의 증명.** 두 등식과 $\mathbf{E}_6(\rho) \ne 0$은 [[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (3)이다. $\mathbf{E}_4(i) > 1$은 [[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (5)의 (i)에서 $t = 1$인 경우이고, 마지막 두 등식은 그 항목의 (4)이다. $\mathbf{E}_6(\rho)$가 실수임을 보인다. $-\overline{\rho} = \rho + 1$이므로([[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (1)) [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (3)과 주기성에 의해
$$
\begin{aligned}
\overline{\mathbf{E}_6(\rho)} &= \mathbf{E}_6(-\overline{\rho}) \\
&= \mathbf{E}_6(\rho + 1) = \mathbf{E}_6(\rho)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[근삿값]
급수로 셈하면 $\mathbf{E}_4(i)$는 약 $1.45576$이고 $\mathbf{E}_6(\rho)$는 약 $2.88154$입니다. $1.45576^3$은 약 $3.0851$이고, $1728\,\mathbf{\Delta}(i)$는 약 $1728 \times 0.00178537$, 곧 약 $3.0851$입니다. $2.88154^2$은 약 $8.3033$이고, $-1728\,\mathbf{\Delta}(\rho)$는 약 $1728 \times 0.00480514$, 곧 약 $8.3033$입니다. 이 수들은 모두 어림이고, 정확한 등식은 (4)가 말하는 것입니다.
:::

:::example[아무 궤도에서나 $0$이 되는 형식]
$w \in \mathfrak{H}$를 마음대로 골라 $c = \mathsf{j}(w)$로 두면, (3)에 의해 $\mathbf{E}_4^3 - \mathsf{j}(w)\,\mathbf{\Delta}$는 $w$의 궤도에서만 $0$인 무게 $12$의 형식입니다. $w = 2i$이면 $e = 1$이므로 중복도는 $1$입니다.
:::

:::counterexample[무게 8 에서 궤도를 마음대로 고르기]
무게 $8$에서는 그렇게 할 수 없습니다. $\mathbf{M}_8$의 영함수가 아닌 원소는 모두 $\mathbf{E}_4^2$의 상수배이므로([[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (3)과 (6)) 영점은 언제나 $\mathcal{O}_\rho$입니다.
:::

## 확인 질문

:::check[$\mathbf{E}_4'(\rho)$는 $0$인가?]
아닙니다. (1)에 의해 $\rho$는 $\mathbf{E}_4$의 중복도 $1$인 영점이므로 도함수의 값은 $0$이 아닙니다.
:::

:::check[$\mathbf{M}_{12}$의 원소 가운데 $i$와 $2i$에서 모두 $0$인 것은?]
영함수뿐입니다. $\mathsf{j}(i) \ne \mathsf{j}(2i)$이므로([[j-function-is-bijective-on-orbits|j-함수는 궤도를 하나씩 가른다]]의 (5)) $i$와 $2i$는 다른 궤도의 점인데, (3)에 의해 영함수가 아닌 형식은 많아야 궤도 하나에서만 $0$입니다.
:::

:::check[$\mathbf{E}_4^3$과 $\mathbf{E}_6^2$은 (3)의 (ii)에서 $c$가 얼마일 때인가?]
$\mathbf{E}_4^3$은 $c = 0$, $\mathbf{E}_6^2 = \mathbf{E}_4^3 - 1728\,\mathbf{\Delta}$는 $c = 1728$일 때입니다. 중복도는 각각 $\rho$의 궤도에서 $3$, $i$의 궤도에서 $2$이고, (1)과 맞습니다.
:::
