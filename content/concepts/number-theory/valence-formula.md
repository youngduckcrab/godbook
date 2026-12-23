---
title: 영점의 개수 공식
title_en: The Valence Formula
aliases: [모듈러 형식의 영점의 개수, 무게와 영점의 개수, valence formula, k/12 formula]
kind: theorem
field: number-theory
msc: ["11F11"]
level: undergrad
proof: full
summary: "영함수가 아닌 무게 k 의 모듈러 형식에서, ∞ 에서의 차수와 궤도마다의 영점의 중복도를 e 로 나눈 수를 모두 더하면 k/12 이다. 적분을 쓰지 않고, 형식의 12제곱을 𝚫 의 k제곱으로 나눈 함수를 𝗃 의 다항식으로 쓰고 일차식으로 인수분해하여 증명한다."
requires: [sum-over-a-finite-set, congruence-modulo-n, complex-polynomial-function, complex-factor-theorem, upper-half-plane, modular-group-is-a-free-product, orbit-of-an-action, equivalent-points-in-fundamental-domain, operations-on-q-expansions, modular-form, products-of-modular-forms, zeros-of-modular-forms-along-orbits, weight-zero-modular-forms-are-constant, modular-discriminant, discriminant-is-a-cusp-form, dimension-of-spaces-of-modular-forms, j-function, invariant-functions-are-polynomials-in-j, multiplicity-of-j, cusp-forms-are-multiples-of-discriminant, modular-forms-of-small-weight, j-function-is-bijective-on-orbits]
sources:
  - ref: stein-modular-forms
    loc: "2.2절 Structure Theorem for Level 1 Modular Forms, Theorem 2.11 (Valence Formula)과 Proposition 2.13·Theorem 2.14 의 증명, p.17–18"
    checked: original
    note: "(2)의 진술과 이름의 근거이다. 출처는 증명을 싣지 않고 유수 정리를 쓰는 증명이 다른 책(Serre)에 있다고 적는다. 출처의 합은 기본 영역의 i 와 ρ 가 아닌 원소에 걸친다고 적혀 있어, 경계에서 서로 동치인 두 점과 ρ + 1 을 하나로 세어야 한다는 것이 드러나 있지 않다. 이 항목은 궤도에 걸쳐 더한다. 예 '𝚫 와 상수함수'의 𝚫 부분은 Theorem 2.14 의 증명과, 확인 질문 '𝐌₂ = {0} 을 (3)에서 읽어 내면?'은 Proposition 2.13 의 증명과 겹친다. Proposition 2.13 은 무게가 음수인 경우도 이 공식에서 얻는다."
  - ref: cohen-introduction-modular-forms
    loc: "3.2절 Basic Results, Theorem 3.5 와 Corollary 3.6 의 앞 문단, p.11–12; 6.2절, p.44"
    checked: original
    note: "(1)의 진술의 근거이다. e 를 분모로 쓰는 꼴이 같다. 출처는 기본 영역의 경계를 따라 F′/F 를 적분한다고 길만 적는다. 이 항목의 증명은 적분을 쓰지 않는다. 확인 질문의 무게가 음수인 경우는 출처도 Corollary 3.6 의 앞 문단에서 이 공식의 결과로 적는다. 6.2절은 군 Γ₀(N) 에서 같은 공식을 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbf{M}_k$는 [[modular-form|모듈러 형식과 첨점 형식]], 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]], $\infty$에서의 차수 $\operatorname{ord}_\infty$는 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 것이다. 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 궤도는 군 $SL_2(\mathbb{Z})$([[modular-group-is-a-free-product|모듈러 군은 자유곱이다]])의 $\mathfrak{H}$ 위의 작용의 궤도([[orbit-of-an-action|궤도]])이고, 점 $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 것이다. $\operatorname{ord}_z(f)$, $\operatorname{ord}_{\mathcal{O}}(f)$, $e_{\mathcal{O}}$와 합 $\sum_{\mathcal{O}} \operatorname{ord}_{\mathcal{O}}(f)/e_{\mathcal{O}}$는 [[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 것이다. 이 합은 $f$의 영점이 있는 유한 개의 궤도에 걸친 합이다. $i$의 궤도를 $\mathcal{O}_i$, $\rho$의 궤도를 $\mathcal{O}_\rho$로 쓴다. $e_{\mathcal{O}}$는 $\mathcal{O}_i$에서 $2$, $\mathcal{O}_\rho$에서 $3$, 그 밖의 궤도에서 $1$이다.

$k$가 정수이고 $f \in \mathbf{M}_k$가 영함수가 아니라 하자. 다음이 성립한다.

1. (**영점의 개수 공식**)
   $$
   \operatorname{ord}_\infty(f) + \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}} = \frac{k}{12}
   $$
   이다.
2. ($i$와 $\rho$를 따로 쓴 꼴) $n(f)$를 $\mathcal{O}_i$와 $\mathcal{O}_\rho$가 아닌 궤도에 걸친 $\operatorname{ord}_{\mathcal{O}}(f)$의 합이라 하면, $n(f)$는 $0$ 이상인 정수이고
   $$
   \begin{aligned}
   &\operatorname{ord}_\infty(f) + \frac{1}{2}\operatorname{ord}_i(f) \\
   &\quad + \frac{1}{3}\operatorname{ord}_\rho(f) + n(f) = \frac{k}{12}
   \end{aligned}
   $$
   이다.
3. ($i$와 $\rho$에서의 차수) $k$는 짝수이고
   $$
   \begin{aligned}
   \operatorname{ord}_i(f) &\equiv \frac{k}{2} \pmod{2}, \\
   \operatorname{ord}_\rho(f) &\equiv k \pmod{3}
   \end{aligned}
   $$
   이다. 합동은 [[congruence-modulo-n|합동 (mod n)]]의 것이다.
4. (영점이 없는 형식) $f$가 $\mathfrak{H}$에 영점을 갖지 않는 것은 정확히, $k$가 $0$ 이상인 $12$의 배수이고 $f = c\,\mathbf{\Delta}^{k/12}$인 $0$이 아닌 복소수 $c$가 있을 때이다.
:::

:::english
$\mathbf{M}_k$ is that of the entry on modular forms and cusp forms, the function $\mathbf{\Delta}$ that of the entry on the modular discriminant, and the order at infinity $\operatorname{ord}_\infty$ that of the entry on operations on $q$-expansions. The upper half-plane $\mathfrak{H}$ is that of the entry on it, an orbit is an orbit of the action of the group $SL_2(\mathbb{Z})$ on $\mathfrak{H}$, and the point $\rho = \exp(2\pi i/3)$ is that of the entry on equivalent points in the fundamental domain. The numbers $\operatorname{ord}_z(f)$, $\operatorname{ord}_{\mathcal{O}}(f)$, $e_{\mathcal{O}}$ and the sum $\sum_{\mathcal{O}} \operatorname{ord}_{\mathcal{O}}(f)/e_{\mathcal{O}}$ are those of the entry on zeros of modular forms along orbits; the sum runs over the finitely many orbits that contain a zero of $f$. The orbit of $i$ is written $\mathcal{O}_i$ and the orbit of $\rho$ is written $\mathcal{O}_\rho$. The number $e_{\mathcal{O}}$ is $2$ for $\mathcal{O}_i$, $3$ for $\mathcal{O}_\rho$, and $1$ for every other orbit.

Let $k$ be an integer and let $f \in \mathbf{M}_k$ not be the zero function. The following hold.

1. (**Valence formula**)
   $$
   \operatorname{ord}_\infty(f) + \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}} = \frac{k}{12}.
   $$
2. (Form with $i$ and $\rho$ written separately) Let $n(f)$ be the sum of $\operatorname{ord}_{\mathcal{O}}(f)$ over the orbits other than $\mathcal{O}_i$ and $\mathcal{O}_\rho$. Then $n(f)$ is an integer $\ge 0$ and
   $$
   \begin{aligned}
   &\operatorname{ord}_\infty(f) + \frac{1}{2}\operatorname{ord}_i(f) \\
   &\quad + \frac{1}{3}\operatorname{ord}_\rho(f) + n(f) = \frac{k}{12}.
   \end{aligned}
   $$
3. (Orders at $i$ and $\rho$) The integer $k$ is even, and
   $$
   \begin{aligned}
   \operatorname{ord}_i(f) &\equiv \frac{k}{2} \pmod{2}, \\
   \operatorname{ord}_\rho(f) &\equiv k \pmod{3}.
   \end{aligned}
   $$
4. (Forms without zeros) $f$ has no zero in $\mathfrak{H}$ exactly when $k$ is a multiple of $12$ with $k \ge 0$ and $f = c\,\mathbf{\Delta}^{k/12}$ for some nonzero complex number $c$.
:::

## 직관

차수가 $d$인 복소 다항함수의 근은 중복도까지 세면 꼭 $d$개입니다. 이 공식은 모듈러 형식에서 무게가 그 차수의 구실을 한다는 말입니다. 무게 $k$만 알면, 어떤 형식이든 영점의 수가 $k/12$로 정해집니다. 다만 세는 법에 약속이 둘 있습니다. 점이 아니라 궤도를 세고, $\infty$ 쪽에서 $q^a$으로 시작하는 것도 영점 $a$개로 칩니다.

$i$와 $\rho$에서 $2$와 $3$으로 나누는 까닭은 $\mathsf{j}$로 보면 분명합니다. $\mathsf{j} - c$는 어느 값 $c$에서나 "영점 하나"를 가져야 공평한데, $c = 1728$이면 영점 $i$의 중복도가 $2$이고 $c = 0$이면 영점 $\rho$의 중복도가 $3$입니다. 그것을 하나로 세려면 $2$와 $3$으로 나누어야 합니다.

증명은 이 생각을 그대로 따라갑니다. 무게를 없앤 함수 $f^{12}/\mathbf{\Delta}^k$은 $\mathsf{j}$의 다항식이고, 다항식은 일차식의 곱입니다. 일차식 $\mathsf{j} - c$마다 영점은 하나씩입니다. 그러니 다항식의 차수를 읽으면 영점의 수가 나옵니다. 기본 영역의 둘레를 따라 $f'/f$를 적분하는 증명도 있습니다. 그 길에서는 경계에 영점이 있을 때 영점을 피하도록 경로를 고쳐야 합니다.

## 증명

$\Sigma(f)$로 합 $\sum_{\mathcal{O}} \operatorname{ord}_{\mathcal{O}}(f)/e_{\mathcal{O}}$를 나타낸다. 영함수가 아닌 두 모듈러 형식 $f$, $g$에서 $\Sigma(fg) = \Sigma(f) + \Sigma(g)$이고, $\Sigma(f) = 0$인 것은 정확히 $f$가 $\mathfrak{H}$에 영점을 갖지 않을 때이다([[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 (4)). 이 기호는 이 증명 안에서만 쓴다.

:::idea
$a = \operatorname{ord}_\infty(f)$, $d = k - 12a$라 하자. $f^{12}/\mathbf{\Delta}^k = P \circ \mathsf{j}$인 차수 $d$의 다항함수([[complex-polynomial-function|복소 다항함수]]) $P$가 있다. $P$를 일차식으로 인수분해하면 양변의 $\Sigma$에서 $12\,\Sigma(f) = d$가 나온다.
:::

:::hint
$d < 0$일 수 없다는 것은 $f^{12}/\mathbf{\Delta}^k$이 무게 $0$인 첨점 형식이 된다는 데서 나온다.
:::

:::hint
$\mathsf{j} - c$는 모듈러 형식이 아니지만 $\mathbf{\Delta}(\mathsf{j} - c) = \mathbf{E}_4^3 - c\,\mathbf{\Delta}$는 무게 $12$인 모듈러 형식이다. $\mathbf{\Delta}$에는 영점이 없으므로 이것을 곱해도 $\Sigma$는 바뀌지 않는다.
:::

:::proof
**1의 증명.** $f$가 영함수가 아니므로 $k$는 $0$ 이상인 짝수이다([[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (1)). $a = \operatorname{ord}_\infty(f)$, $d = k - 12a$로 둔다. $\mathbf{\Delta}^k$은 $\mathbf{M}_{12k}$의 원소이고 모든 값이 $0$이 아니며 $\operatorname{ord}_\infty(\mathbf{\Delta}^k) = k$이다([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (4)). $f^{12}$도 $\mathbf{M}_{12k}$의 원소이고 영함수가 아니다([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)). 정칙함수
$$
h = \frac{f^{12}}{\mathbf{\Delta}^k}
$$
을 생각한다. 모든 $\gamma \in SL_2(\mathbb{Z})$와 $z$에서 $h(\gamma \cdot z) = h(z)$이다. 분자와 분모의 무게가 같기 때문이다([[modular-form|모듈러 형식과 첨점 형식]]의 (1)).

*$d \ge 0$이다.* $d < 0$이면 $\operatorname{ord}_\infty(f^{12}) = 12a > k = \operatorname{ord}_\infty(\mathbf{\Delta}^k)$이므로 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (4)의 (ii)에 의해 $h \in \mathbf{S}_0$이고, [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (1)에 의해 $h$는 영함수이다. 그러면 $f^{12}$이 영함수가 되어 모순이다.

*$h$는 $\mathsf{j}$의 다항식이고 그 차수는 $d$이다.* [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (4)에 의해 $f = q^a F$이고 $F$는 $q$-전개를 가지며 $F(\infty) \ne 0$이다. [[modular-discriminant|모듈러 판별식]]의 (2)의 함수 $V$로 $\mathbf{\Delta} = qV$, $V(\infty) = 1$이고 $V$의 모든 값은 $0$이 아니다. 따라서
$$
q^d h = \frac{q^d\,q^{12a} F^{12}}{q^k V^k} = \frac{F^{12}}{V^k}
$$
이다. 이 함수를 $h_1$이라 하면 $h_1$은 $q$-전개를 갖고([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (6)), $h_1 V^k = F^{12}$의 상수항을 견주면 $h_1(\infty) = F(\infty)^{12} \ne 0$이다(같은 항목의 (1)). 특히 $q^d h$는 $\infty$에서 유계이므로 [[invariant-functions-are-polynomials-in-j|불변인 정칙함수와 j 의 다항식]]의 (1)과 (2)에 의해 $h = P \circ \mathsf{j}$이고 $\deg P = d$인 복소 다항함수 $P$가 있다.

*$P$를 인수분해한다.* $P$의 최고차계수를 $\alpha$라 하자. $\alpha \ne 0$이다. $d \ge 1$이면 [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (4)에 의해 복소수의 열 $c_1, \dots, c_d$가 있어 모든 $w \in \mathbb{C}$에서 $P(w) = \alpha\,(w - c_1) \cdots (w - c_d)$이다. $d = 0$이면 $P$는 값이 $\alpha$인 상수함수이고, 아래에서 곱을 빈 곱으로 읽으면 된다. 복소수 $c$에 대하여 $g_c = \mathbf{E}_4^3 - c\,\mathbf{\Delta}$로 쓰면 [[j-function|j-함수]]의 정의에 의해 $g_c = \mathbf{\Delta}\,(\mathsf{j} - c)$이다. $f^{12} = \mathbf{\Delta}^k\,(P \circ \mathsf{j})$의 양변에 $\mathbf{\Delta}^d$을 곱하면
$$
\mathbf{\Delta}^d f^{12} = \alpha\,\mathbf{\Delta}^k\,g_{c_1} \cdots g_{c_d}
$$
이다. 양변은 영함수가 아닌 모듈러 형식의 곱이다.

*$\Sigma$를 견준다.* $\mathbf{\Delta}$에는 영점이 없으므로 $\Sigma(\mathbf{\Delta}^d) = \Sigma(\mathbf{\Delta}^k) = 0$이고, $0$이 아닌 상수 $\alpha$는 영점과 중복도를 바꾸지 않는다. [[multiplicity-of-j|j − c 의 영점의 중복도]]의 (3)에 의해 모든 $c$에서 $\Sigma(g_c) = 1$이다. 따라서
$$
12\,\Sigma(f) = \Sigma(g_{c_1}) + \cdots + \Sigma(g_{c_d}) = d
$$
이다. $d = k - 12a$이므로 $a + \Sigma(f) = k/12$이다.

**2의 증명.** 영점이 있는 궤도 전체의 집합에 $\mathcal{O}_i$와 $\mathcal{O}_\rho$를 보탠 유한집합에 걸쳐 더해도 합은 $\Sigma(f)$이다([[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 (4)). $\mathcal{O}_i$와 $\mathcal{O}_\rho$는 서로 다른 궤도이고([[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (5)) 다른 궤도에서는 $e_{\mathcal{O}} = 1$이므로, 두 항을 떼어 내면
$$
\begin{aligned}
\Sigma(f) &= \frac{1}{2}\operatorname{ord}_i(f) \\
&\quad + \frac{1}{3}\operatorname{ord}_\rho(f) + n(f)
\end{aligned}
$$
이다. $n(f)$는 $0$ 이상인 정수들의 유한 합([[sum-over-a-finite-set|유한집합 위의 합]])이다.

**3의 증명.** $k$가 짝수라는 것은 이미 보였다. $x = \operatorname{ord}_i(f)$, $y = \operatorname{ord}_\rho(f)$, $l = \operatorname{ord}_\infty(f) + n(f)$로 두면 $x$, $y$, $l$은 정수이고, (2)에 $12$를 곱하면
$$
12l + 6x + 4y = k
$$
이다. $4y = 3y + y$이므로 $y - k = -3(4l + 2x + y)$이고, 따라서 $y \equiv k \pmod{3}$이다. 양변을 $2$로 나누면 $6l + 3x + 2y = \frac{k}{2}$이고 $x - \frac{k}{2} = -2(3l + x + y)$이므로 $x \equiv \frac{k}{2} \pmod{2}$이다.

**4의 증명.** $m$이 $0$ 이상인 정수이고 $c \ne 0$이면 $c\,\mathbf{\Delta}^m$에는 영점이 없다. 거꾸로 $f$에 영점이 없다고 하자. $\Sigma(f) = 0$이므로 (1)에 의해 $k/12 = \operatorname{ord}_\infty(f)$는 $0$ 이상인 정수이다. 이것을 $m$이라 하자. $f$와 $\mathbf{\Delta}^m$은 둘 다 $\mathbf{M}_{12m}$의 원소이고 $\infty$에서의 차수가 $m$으로 같으며 $\mathbf{\Delta}^m$의 모든 값은 $0$이 아니므로, [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (4)에 의해 $f = c\,\mathbf{\Delta}^m$인 복소수 $c$가 있다. $f$가 영함수가 아니므로 $c \ne 0$이다.
:::

## 예시와 반례

:::example[𝚫 와 상수함수]
$\mathbf{\Delta}$에서는 $\operatorname{ord}_\infty(\mathbf{\Delta}) = 1$이고 $\mathfrak{H}$에 영점이 없으므로 공식의 두 변은 $1 + 0 = 12/12$입니다. $0$이 아닌 상수함수는 무게 $0$이고 두 변이 모두 $0$입니다.
:::

:::example[$\mathbf{E}_{12}$의 영점]
$\mathbf{E}_{12}(\infty) = 1$이므로 $\operatorname{ord}_\infty(\mathbf{E}_{12}) = 0$이고 합은 $1$입니다. 어디에서 $0$이 되는지도 말할 수 있습니다. $\mathbf{E}_{12} - \mathbf{E}_4^3$은 상수항이 $0$인 무게 $12$의 형식이므로 $\mathbf{\Delta}$의 배수이고([[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (4)), $q$의 계수를 견주면
$$
\begin{aligned}
\mathbf{E}_{12} &= \mathbf{E}_4^3 - c\,\mathbf{\Delta}, \\
c &= 720 - \frac{65520}{691} = \frac{432000}{691}
\end{aligned}
$$
입니다. 따라서 $\mathbf{E}_{12}$의 영점은 $\mathsf{j}(z) = \frac{432000}{691}$인 궤도 하나입니다. $0 < \frac{432000}{691} < 1728$이므로 [[j-function-is-bijective-on-orbits|j-함수는 궤도를 하나씩 가른다]]의 (5)에 의해 이 궤도는 원 $|z| = 1$ 위에, $i$도 $\rho$도 아닌 점을 갖습니다. $e = 1$이고 중복도도 $1$입니다.
:::

:::counterexample[나누지 않고 센 영점]
$\mathbf{E}_4$와 $\mathbf{E}_6$은 $\mathfrak{H}$에 영점이 있습니다($\mathbf{E}_4(\rho) = 0$, $\mathbf{E}_6(i) = 0$). 중복도를 $e_{\mathcal{O}}$로 나누지 않으면 합은 $1$ 이상인데 $4/12$와 $6/12$는 $1$보다 작으므로 등식이 성립하지 않습니다.
:::

## 확인 질문

:::check[𝐌₂ = {0} 을 (3)에서 읽어 내면?]
$f \in \mathbf{M}_2$가 영함수가 아니면 (3)에 의해 $\operatorname{ord}_i(f)$는 홀수, $\operatorname{ord}_\rho(f)$는 $3$으로 나눈 나머지가 $2$이므로 각각 $1$ 이상, $2$ 이상입니다. 그러면 (2)의 왼쪽은 $\frac{1}{2} + \frac{2}{3}$ 이상인데 오른쪽은 $\frac{1}{6}$이어서 모순입니다. 이 사실은 [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (4)에서 다른 방법으로 이미 증명했습니다.
:::

:::check[공식의 증명에서 $k < 0$인 경우는 어떻게 다루었는가?]
따로 다룰 것이 없습니다. $k < 0$이면 $\mathbf{M}_k$에는 영함수뿐이어서 가정을 만족하는 $f$가 없습니다. 공식에서도 왼쪽은 $0$ 이상이므로 $k < 0$일 수 없다는 것이 보이지만, 위의 증명이 그 사실을 먼저 쓰므로 공식이 그것의 새 증명을 주지는 않습니다.
:::

:::check[영함수가 아닌 $f \in \mathbf{M}_{16}$의 영점은 어떤 모양일 수 있는가?]
$16/12 = 4/3$이고 (3)에 의해 $\operatorname{ord}_\rho(f)$는 $3$으로 나눈 나머지가 $1$, $\operatorname{ord}_i(f)$는 짝수입니다. $\rho$에서 $\frac{1}{3}$을 떼면 $1$이 남습니다. 남은 $1$은 $\infty$에서의 차수 $1$이거나, $i$에서 중복도 $2$이거나, $\rho$에서 중복도 $3$을 더한 것이거나, 다른 궤도 하나에서 중복도 $1$입니다. 네 경우는 차례로 $\mathbf{E}_4\mathbf{\Delta}$, $\mathbf{E}_4\mathbf{E}_6^2$, $\mathbf{E}_4^4$, $\mathbf{E}_4(\mathbf{E}_4^3 - c\,\mathbf{\Delta})$($c \ne 0$, $c \ne 1728$)에서 일어납니다.
:::
