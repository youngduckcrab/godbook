---
title: j − c 의 영점의 중복도
title_en: Multiplicities of the Zeros of j − c
aliases: [𝗃 의 도함수의 영점, multiplicity of zeros of j minus c, critical points of the j-function]
kind: theorem
field: number-theory
msc: ["11F03"]
level: undergrad
proof: full
summary: "함수 𝗃 − 𝗃(z₀) 의 영점 z₀ 의 중복도는 e, 곧 z₀ 의 안정자의 원소의 개수의 절반이다. i 와 동치인 점에서 2, ρ 와 동치인 점에서 3, 그 밖의 점에서 1 이다. 그래서 𝗃 의 도함수는 i 나 ρ 와 동치인 점에서만 0 이다."
requires: [number-of-elements-is-unique, orbit-of-an-action, stabilizer-and-fixed-points, orbit-stabilizer-theorem, complex-derivative, zeros-of-holomorphic-functions, identity-theorem, number-of-zeros-in-a-disk, open-mapping-theorem, open-set-in-metric-space, upper-half-plane, modular-group-is-a-free-product, moebius-action-on-upper-half-plane, equivalent-points-in-fundamental-domain, finitely-many-moebius-returns, products-of-modular-forms, zeros-of-modular-forms-along-orbits, q-expansion-of-eisenstein-series, modular-discriminant, discriminant-is-a-cusp-form, j-function, non-real-values-of-j, j-function-is-bijective-on-orbits, ramanujan-differential-identities]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.9절, Exercise 3.32 의 1과 3, p.27; Examples 의 뒤 문단, p.28; 3.10절 Derivatives of Modular Forms, p.29–30"
    checked: original
    note: "Exercise 3.32 의 1 은 𝗃, 𝗃 − 1728, D(𝗃) 의 차수를 ρ, i, 그 밖의 점에서 구하게 한다. 그 가운데 i 와 ρ 에서의 𝗃 − 1728 과 𝗃 의 차수가 (1)의 특별한 경우이고, D(𝗃) 의 영점이 (2)이다. 그 3 에 D(j) = −E₄²E₆/∆ 가 있고 예 '도함수의 식'의 등식이다. p.27 은 가운데에 −E₁₄ 를 적으면서 분모 ∆ 를 쓰지 않았고, p.29 와 p.30 은 −E₁₄/∆ 로 적는다. 출처의 길은 개수 공식을 무게 0 인 함수로 넓혀 쓰는 것이고, 이 항목은 안정자의 원소의 개수를 직접 센다. 확인 질문 '𝗃 − 1728 은 상반평면 위의 어떤 정칙함수의 제곱인가?'의 제곱근 함수는 p.28 이 (j − 1728)^(1/2) 로 언급한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], $SL_2(\mathbb{Z})$-동치, $\rho = \exp(2\pi i/3)$과 자연수 $e_z$는 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]], 함수 $\mathsf{j}$는 [[j-function|j-함수]]의 것이다. 영점과 그 중복도는 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 것이고, $\operatorname{ord}_{\mathcal{O}}$, $e_{\mathcal{O}}$와 궤도에 걸친 합은 [[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 것이다. $e_z$는 $z$가 $i$와 동치이면 $2$, $\rho$와 동치이면 $3$, 그 밖에는 $1$이다. $\mathbf{E}_4$는 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]]의 것이다. 복소수 $c$에 대하여 $z$에서의 값이 $\mathsf{j}(z) - c$인 함수를 $\mathsf{j} - c$로 쓴다.

1. (중복도) 모든 $z_0 \in \mathfrak{H}$에서 함수 $\mathsf{j} - \mathsf{j}(z_0)$의 영점 $z_0$의 중복도는 $e_{z_0}$이다.
2. (도함수의 영점) $z \in \mathfrak{H}$에 대하여 $\mathsf{j}'(z) = 0$인 것은 정확히 $z$가 $i$나 $\rho$와 $SL_2(\mathbb{Z})$-동치일 때이다.
3. (무게 $12$인 형식의 말로) $c$가 복소수이면 $g_c = \mathbf{E}_4^3 - c\,\mathbf{\Delta}$는 $g_c(\infty) = 1$인 $\mathbf{M}_{12}$의 원소이고, 그 영점 전체의 집합은 궤도 하나 $\mathcal{O} = \{z \in \mathfrak{H} : \mathsf{j}(z) = c\}$이다. $\operatorname{ord}_{\mathcal{O}}(g_c) = e_{\mathcal{O}}$이고, 따라서
   $$
   \sum_{\mathcal{O}'} \frac{\operatorname{ord}_{\mathcal{O}'}(g_c)}{e_{\mathcal{O}'}} = 1
   $$
   이다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, $SL_2(\mathbb{Z})$-equivalence with $\rho = \exp(2\pi i/3)$ and the natural number $e_z$, and the function $\mathsf{j}$ are those of the entries on the upper half-plane, on the modular group as a free product, on equivalent points in the fundamental domain, and on the $\mathsf{j}$-function. Zeros and their multiplicities are those of the entry on zeros of holomorphic functions, and $\operatorname{ord}_{\mathcal{O}}$, $e_{\mathcal{O}}$ and sums over orbits are those of the entry on zeros of modular forms along orbits. The number $e_z$ is $2$ if $z$ is equivalent to $i$, $3$ if $z$ is equivalent to $\rho$, and $1$ otherwise. $\mathbf{E}_4$ and $\mathbf{\Delta}$ are those of the entries on the $q$-expansion of Eisenstein series and on the modular discriminant. For a complex number $c$, the function with value $\mathsf{j}(z) - c$ at $z$ is written $\mathsf{j} - c$.

1. (Multiplicity) For every $z_0 \in \mathfrak{H}$, the multiplicity of the zero $z_0$ of the function $\mathsf{j} - \mathsf{j}(z_0)$ is $e_{z_0}$.
2. (Zeros of the derivative) For $z \in \mathfrak{H}$ we have $\mathsf{j}'(z) = 0$ exactly when $z$ is $SL_2(\mathbb{Z})$-equivalent to $i$ or to $\rho$.
3. (In terms of forms of weight $12$) If $c$ is a complex number, then $g_c = \mathbf{E}_4^3 - c\,\mathbf{\Delta}$ is an element of $\mathbf{M}_{12}$ with $g_c(\infty) = 1$, and the set of all its zeros is the single orbit $\mathcal{O} = \{z \in \mathfrak{H} : \mathsf{j}(z) = c\}$. We have $\operatorname{ord}_{\mathcal{O}}(g_c) = e_{\mathcal{O}}$, and hence
   $$
   \sum_{\mathcal{O}'} \frac{\operatorname{ord}_{\mathcal{O}'}(g_c)}{e_{\mathcal{O}'}} = 1.
   $$
:::

## 직관

$z$를 $-1/z$로 옮기는 변환은 $i$를 고정하고 $i$의 둘레를 반 바퀴 돌립니다. 그러므로 $i$ 가까이의, $i$가 아닌 점 $z'$과 그것을 돌린 점 $-1/z'$은 서로 다른 점인데 $\mathsf{j}$의 값이 같습니다. $i$의 둘레에서 $\mathsf{j}$는 값마다 두 번씩 갖는 셈이고, 이것이 중복도 $2$입니다. $\rho$를 고정하는 변환은 $\rho$의 둘레를 삼분의 일 바퀴씩 돌리므로 $\rho$ 가까이의 서로 다른 점 셋이 같은 값을 갖습니다. $i$와도 $\rho$와도 동치가 아닌 점에서는 그 점을 고정하는 변환이 항등변환뿐이어서, 그 점에 충분히 가까운 점들의 값이 모두 다릅니다.

증명은 이 말을 그대로 셉니다. 중복도는 가까운 값 $c'$을 갖는 점이 $z_0$ 둘레에 몇 개인지와 같고, 그 점들은 궤도 하나를 이루므로 $z_0$의 안정자가 옮긴 것들입니다.

## 증명

:::idea
$z_0$ 둘레의 작은 원판 $B$를 잡는다. $\mathsf{j}(z_0)$에 가까운 값 $c'$을 갖는 점은 중복도까지 세어 $B$에 $m$개이다. $c'$을 실수가 아닌 것으로 잡으면 그 점들은 모두 중복도가 $1$이고 서로 동치여서, $z_0$의 안정자의 궤도 하나가 된다. 그 원소의 개수를 센다.
:::

:::hint
실수가 아닌 $c'$은 [[open-mapping-theorem|정칙함수의 열린 사상 정리]]이 준다. $z_0$의 둘레의 열린집합의 상은 열린집합이다.
:::

:::hint
$I_2$와 $-I_2$는 같은 변환을 주므로, 안정자의 원소 $2e_{z_0}$개가 옮긴 점은 $e_{z_0}$개이다.
:::

:::proof
$G = SL_2(\mathbb{Z})$로 쓴다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. $\mathfrak{H}$는 영역이고 $\mathsf{j}$는 상수함수가 아닌 정칙함수이므로([[upper-half-plane|상반평면]]의 (1), [[j-function|j-함수]]의 (1)과 (5)) 모든 복소수 $c$에서 $\mathsf{j} - c$의 영점의 중복도가 정해진다([[identity-theorem|일치 정리]]의 (4)).

**1의 증명.** $z_0 \in \mathfrak{H}$라 하고 $c_0 = \mathsf{j}(z_0)$, $\mathsf{j} - c_0$의 영점 $z_0$의 중복도를 $m$이라 하자.

*원판을 잡는다.* [[finitely-many-moebius-returns|콤팩트 집합과 다시 만나는 변환은 유한 개]]의 (3)이 $z_0$에 대하여 주는 양의 실수를 $r_0$이라 하자. [[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (i)에 의해 $r < r_0$이고 그 항목의 (2)의 가정을 $p = z_0$에서 만족하는 양의 실수 $r$이 있다. 곧 $C(z_0, r) \subseteq \mathfrak{H}$이고 $0 < |z - z_0| \le r$이면 $\mathsf{j}(z) \ne c_0$이다. 그 항목의 (1)의 (i)의 $\delta$를 하나 잡으면 (2)에 의해, $|c' - c_0| < \delta$인 모든 $c'$에서
$$
N(\mathsf{j} - c';\, z_0, r) = m
$$
이다. $B = B(z_0, r)$로 쓴다.

*가까운 값 하나를 고른다.* [[finitely-many-moebius-returns|콤팩트 집합과 다시 만나는 변환은 유한 개]]의 (4)를 $z_0$과 이 $r$에 써서, $z_0 \in W \subseteq B$이고 모든 $\gamma \in G_{z_0}$에서 $\gamma W = W$인 열린집합 $W$를 잡는다. $\mathsf{j}(W)$는 $c_0$을 원소로 갖는 열린집합이므로([[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (ii)) $B(c_0, \varepsilon) \subseteq \mathsf{j}(W)$이고 $\varepsilon \le \delta$인 양의 실수 $\varepsilon$이 있다. $B(c_0, \varepsilon)$에는 실수가 아닌 복소수가 있다. $c_0$이 실수이면 $c_0 + \frac{\varepsilon}{2}\,i$가, 실수가 아니면 $c_0$ 자신이 그렇다. 그것을 $c'$이라 하고 $\mathsf{j}(z') = c'$인 $z' \in W$를 잡는다.

*$B$ 안의 해를 센다.* $A = \{w \in B : \mathsf{j}(w) = c'\}$이라 하자. $c'$은 실수가 아니므로 [[non-real-values-of-j|j 의 실수가 아닌 값]]의 (3)에 의해 $A$의 모든 점에서 $\mathsf{j}'$의 값이 $0$이 아니고, 따라서 $\mathsf{j} - c'$의 영점으로서의 중복도는 $1$이다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)). [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (1)에 의해 $N(\mathsf{j} - c';\, z_0, r) = |A|$이므로 $|A| = m$이다.

*$A = \{\gamma \cdot z' : \gamma \in G_{z_0}\}$이다.* $\gamma \in G_{z_0}$이면 $\gamma \cdot z' \in \gamma W = W \subseteq B$이고 $\mathsf{j}(\gamma \cdot z') = c'$이므로 $\gamma \cdot z' \in A$이다. 거꾸로 $w \in A$라 하자. $\mathsf{j}(w) = \mathsf{j}(z')$은 실수가 아니므로 [[non-real-values-of-j|j 의 실수가 아닌 값]]의 (3)에 의해 $w = \gamma \cdot z'$인 $\gamma \in G$가 있다. $z'$과 $w$는 둘 다 $B$의 점이므로 $\gamma B \cap B \ne \emptyset$이고, $r \le r_0$이므로 $\gamma \in G_{z_0}$이다.

*원소의 개수를 센다.* 군 $G_{z_0}$을 $\mathfrak{H}$에 작용시키면([[orbit-of-an-action|궤도]]의 (5)) $A$는 $z'$의 궤도이고, 그 작용에서 $z'$의 안정자는 $G_{z'} \cap G_{z_0}$이다([[stabilizer-and-fixed-points|안정자와 고정점]]의 (6)의 (i)). $\mathsf{j}(z')$이 실수가 아니므로 $e_{z'} = 1$이고 $G_{z'} = \{I_2, -I_2\}$이다([[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (5)). $I_2$와 $-I_2$는 $G_{z_0}$의 원소이므로 이 안정자는 $\{I_2, -I_2\}$이다. $|G_{z_0}| = 2e_{z_0}$이므로 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)에 의해
$$
2e_{z_0} = |A| \cdot 2
$$
이다. 따라서 $m = |A| = e_{z_0}$이다.

**2의 증명.** $\mathsf{j}'(z)$는 함수 $\mathsf{j} - \mathsf{j}(z)$의 $z$에서의 미분계수이고, 이것이 $0$이 아닌 것은 정확히 영점 $z$의 중복도가 $1$일 때이다([[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (ii)와 (iii)). (1)에 의해 $\mathsf{j}'(z) = 0$인 것은 정확히 $e_z \ne 1$일 때, 곧 $z$가 $i$나 $\rho$와 동치일 때이다.

**3의 증명.** $g_c \in \mathbf{M}_{12}$이고([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)과 (2), [[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (2)) $\mathbf{E}_4(\infty) = 1$, $\mathbf{\Delta}(\infty) = 0$이므로 $g_c(\infty) = 1$이다. 모든 $z$에서
$$
g_c(z) = \mathbf{\Delta}(z)\,(\mathsf{j}(z) - c)
$$
이고 $\mathbf{\Delta}$의 모든 값은 $0$이 아니므로([[modular-discriminant|모듈러 판별식]]의 (1)) $g_c$의 영점 전체는 $\{z : \mathsf{j}(z) = c\}$이다. 이것은 궤도 하나이다([[j-function-is-bijective-on-orbits|j-함수는 궤도를 하나씩 가른다]]의 (3)). 그 점 $z_0$에서 (1)에 의해 $\mathsf{j}(z) - c = (z - z_0)^{e_{z_0}} h(z)$이고 $h(z_0) \ne 0$인 정칙함수 $h$가 있으므로 $g_c(z) = (z - z_0)^{e_{z_0}}\,\mathbf{\Delta}(z)\,h(z)$이고 $\mathbf{\Delta}(z_0)h(z_0) \ne 0$이다. 곧 $\operatorname{ord}_{z_0}(g_c) = e_{z_0}$이다. 이 궤도 밖에서는 차수가 $0$이므로 합의 항은 $e_{\mathcal{O}}/e_{\mathcal{O}} = 1$ 하나이다.
:::

## 예시와 반례

:::example[$c = 0$과 $c = 1728$]
$g_0 = \mathbf{E}_4^3$이고 $g_{1728} = \mathbf{E}_4^3 - 1728\,\mathbf{\Delta} = \mathbf{E}_6^2$입니다. $\mathsf{j}(\rho) = 0$이므로 (3)에 의해 $\mathbf{E}_4^3$은 $\rho$의 궤도에서만 $0$이고 중복도는 $3$입니다. $\mathsf{j}(i) = 1728$이므로 $\mathbf{E}_6^2$은 $i$의 궤도에서만 $0$이고 중복도는 $2$입니다.
:::

:::example[도함수의 식]
[[ramanujan-differential-identities|라마누잔의 미분 항등식]]의 $\mathbf{D}\mathbf{E}_4 = \frac{1}{3}(\mathbf{E}_2\mathbf{E}_4 - \mathbf{E}_6)$과 $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$로 $\mathsf{j} = \mathbf{E}_4^3/\mathbf{\Delta}$를 미분하면
$$
\begin{aligned}
\mathbf{D}\mathsf{j} &= \frac{3\mathbf{E}_4^2\,\mathbf{D}\mathbf{E}_4}{\mathbf{\Delta}} - \frac{\mathbf{E}_4^3\,\mathbf{E}_2}{\mathbf{\Delta}} \\
&= -\frac{\mathbf{E}_4^2\,\mathbf{E}_6}{\mathbf{\Delta}}
\end{aligned}
$$
입니다. $\mathbf{D}\mathsf{j}$는 $\mathsf{j}'$에 $\frac{1}{2\pi i}$을 곱한 것이므로, (2)는 $\mathbf{E}_4^2\mathbf{E}_6$의 영점이 $i$와 $\rho$의 궤도뿐이라는 말과 같습니다.
:::

:::counterexample[$e_{z_0}$ 대신 $|G_{z_0}|$]
중복도가 안정자의 원소의 개수라고 하면 틀립니다. $z_0 = 2i$의 안정자는 $\{I_2, -I_2\}$이고 원소가 둘이지만, 중복도는 $1$입니다. $I_2$와 $-I_2$가 $\mathfrak{H}$에서 같은 변환을 주기 때문입니다.
:::

## 확인 질문

:::check[증명에서 $c'$을 실수가 아닌 것으로 고른 까닭은 무엇인가?]
두 가지입니다. $c'$이 실수가 아니면 해의 중복도가 모두 $1$이라는 것을 이미 알기 때문에 $m$이 해의 개수가 됩니다. 또 $e_{z'} = 1$을 알기 때문에 $z_0$의 안정자가 $z'$을 옮긴 점의 개수를 정확히 셀 수 있습니다.
:::

:::check[𝗃 − 1728 은 상반평면 위의 어떤 정칙함수의 제곱인가?]
그렇습니다. (1)에 의해 $\mathsf{j} - 1728$의 영점의 중복도가 모두 $2$로 짝수라는 것과 맞습니다. $\mathbf{\Delta}$는 $f(z) = \exp\bigl(\pi i z - 12\sum_{n=1}^{\infty}\frac{\sigma_1(n)}{n}q^n\bigr)$의 제곱이고([[modular-discriminant|모듈러 판별식]]의 정의) $f$의 값은 $0$이 아니므로 $\mathsf{j} - 1728 = (\mathbf{E}_6/f)^2$입니다.
:::
