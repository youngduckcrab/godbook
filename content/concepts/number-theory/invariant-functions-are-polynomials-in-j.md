---
title: 불변인 정칙함수와 j 의 다항식
title_en: Invariant Holomorphic Functions Are Polynomials in j
aliases: [𝗃 의 다항식, 무게 0 인 불변함수, polynomials in the j-function]
kind: theorem
field: number-theory
msc: ["11F03"]
level: undergrad
proof: full
summary: "상반평면에서 정칙이고 SL₂(ℤ) 의 작용으로 값이 바뀌지 않으며, qᵐ 을 곱하면 허수부가 큰 곳에서 유계가 되는 함수는 차수가 m 이하인 복소 다항함수에 𝗃 를 넣은 것이고, 그 다항함수는 하나뿐이다. qᵐ 을 곱한 함수의 상수항이 zᵐ 의 계수이다."
requires: [complex-polynomial-function, growth-of-complex-polynomial, complex-derivative-rules, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, upper-half-plane, q-expansion, operations-on-q-expansions, modular-form, q-expansion-of-eisenstein-series, modular-discriminant, discriminant-is-a-cusp-form, discriminant-from-e4-and-e6, e4-e6-generate-modular-forms, j-function, weight-zero-modular-forms-are-constant, exponential-power-series]
sources:
  - ref: stein-modular-forms
    loc: "9.4.1.1소절 The j-invariant, Lemma 9.17, p.171; Theorem 9.18 (Sturm) 의 증명, p.171–172"
    checked: original
    note: "(1)과 (3)의 진술의 근거이다. 출처는 다항식의 계수가 g 의 0 이하인 번호의 계수들이 만드는 아이디얼에 든다고 적고, (3)은 그 특별한 경우이다. 증명은 길이 다르다. 출처는 가장 높은 극의 차수에 대한 귀납으로 α𝗃ⁿ 을 빼 나가고, 이 항목은 𝚫ᵐ 을 곱해 무게 12m 의 기저로 한꺼번에 읽는다. 출처의 귀납은 𝐌₀ = ℂ 에서 시작하고, 확인 질문 '$m = 0$이면 정리는 무엇을 말하는가?'가 그 경우이다. Theorem 9.18 의 증명은 f¹²·𝚫^{−k} 을 이 보조정리로 𝗃 의 다항식으로 쓴다."
  - ref: cohen-introduction-modular-forms
    loc: "3.9절, Theorem 3.31, p.27; 4절 Hecke Operators: Ramanujan’s discoveries, Exercise 4.2, p.33"
    checked: original
    note: "Theorem 3.31 은 극을 허락한 함수가 j 의 유리식이라는 더 넓은 진술이고, 증명은 적지 않는다. 예 'q⁻² 으로 시작하는 함수'의 다항식의 절반은 Exercise 4.2 의 2 에 나오는 J²/2 − 196884(J = j − 744)와 같다. Exercise 4.2 의 1 은 j 에 T(2) 를 적용한 함수가 j²/2 − 744j + 81000 임을, 3 은 T(n) 을 적용한 함수가 j 의 다항식임을 보이게 한다. 불변인 함수를 다항식으로 쓰는 문제라는 점이 이 항목의 예시와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 그 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]], 함수 $\mathsf{j}$는 [[j-function|j-함수]], "$\infty$에서 유계", $q$-전개와 상수항은 [[q-expansion|주기함수의 q-전개]]의 것이다. 복소 다항함수와 영함수는 [[complex-polynomial-function|복소 다항함수]], 그 $z^k$의 계수와 차수 $\deg$는 [[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의 것이다. $z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다. 복소 다항함수 $P$에 대하여 $z$에서의 값이 $P(\mathsf{j}(z))$인 함수를 $P \circ \mathsf{j}$로 쓴다.

$m$이 $0$ 이상인 정수이고, 정칙함수 $h : \mathfrak{H} \to \mathbb{C}$가 다음 두 조건을 만족한다고 하자.

- (가) 모든 $\gamma \in SL_2(\mathbb{Z})$와 $z \in \mathfrak{H}$에서 $h(\gamma \cdot z) = h(z)$이다.
- (나) $z$에서의 값이 $q^m h(z)$인 함수는 $\infty$에서 유계이다.

그러면 다음이 성립한다.

1. ($\mathsf{j}$의 다항식) $h = P \circ \mathsf{j}$인 복소 다항함수 $P$가 정확히 하나 있다. 이 $P$는 영함수이거나 $\deg P \le m$이다.
2. (맨 앞의 계수) $z$에서의 값이 $q^m h(z)$인 함수는 $q$-전개를 갖고, 그 상수항은 (1)의 $P$의 $z^m$의 계수와 같다. 따라서 이 상수항이 $0$이 아니면 $\deg P = m$이다.
3. (정수인 계수) (2)의 $q$-전개의 계수가 모두 정수이면 $P$의 계수도 모두 정수이다.

거꾸로 다음이 성립한다.

4. $P$가 영함수이거나 $\deg P \le m$인 복소 다항함수이면, $P \circ \mathsf{j}$는 정칙함수이고 (가)와 (나)를 만족한다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$, its action $\gamma \cdot z$, the function $\mathsf{j}$, "bounded at infinity", $q$-expansions and constant terms are those of the entries on the upper half-plane, on the modular group as a free product, on the action of $SL_2(\mathbb{Z})$ on the upper half-plane, on the $\mathsf{j}$-function, and on $q$-expansions. Complex polynomial functions and the zero function are those of the entry on complex polynomial functions; the coefficient of $z^k$ and the degree $\deg$ are those of the entry on the growth of a complex polynomial function. For $z \in \mathfrak{H}$ write $q = \exp(2\pi i z)$. For a complex polynomial function $P$, the function with value $P(\mathsf{j}(z))$ at $z$ is written $P \circ \mathsf{j}$.

Let $m \ge 0$ be an integer and let $h : \mathfrak{H} \to \mathbb{C}$ be a holomorphic function satisfying the following two conditions.

- (a) $h(\gamma \cdot z) = h(z)$ for all $\gamma \in SL_2(\mathbb{Z})$ and $z \in \mathfrak{H}$.
- (b) The function with value $q^m h(z)$ at $z$ is bounded at infinity.

Then the following hold.

1. (A polynomial in $\mathsf{j}$) There is exactly one complex polynomial function $P$ with $h = P \circ \mathsf{j}$. This $P$ is the zero function or satisfies $\deg P \le m$.
2. (The leading coefficient) The function with value $q^m h(z)$ at $z$ has a $q$-expansion, and its constant term equals the coefficient of $z^m$ in the $P$ of (1). Hence $\deg P = m$ if this constant term is not $0$.
3. (Integral coefficients) If all coefficients of the $q$-expansion in (2) are integers, then all coefficients of $P$ are integers.

Conversely:

4. If $P$ is a complex polynomial function that is the zero function or satisfies $\deg P \le m$, then $P \circ \mathsf{j}$ is holomorphic and satisfies (a) and (b).
:::

## 직관

$\infty$에서 유계인 불변함수는 상수뿐입니다. 이 정리는 $\infty$에서 커지는 것을 허락하되 $q^{-m}$보다 빠르지 않게 하면 무엇이 더 생기는지를 말합니다. $\mathsf{j}$ 자신이 $q^{-1}$의 빠르기로 커지므로 $1, \mathsf{j}, \dots, \mathsf{j}^m$과 그 일차결합이 바로 떠오르는데, 그것이 전부입니다.

왜 전부인지는 두 가지로 볼 수 있습니다. 하나는 앞에서부터 지워 나가는 것입니다. $h$가 $\alpha q^{-m}$으로 시작하면 $h - \alpha\,\mathsf{j}^m$은 덜 빠르게 커지고, 이것을 되풀이하면 끝에는 유계인 불변함수, 곧 상수가 남습니다. 다른 하나는 $\mathbf{\Delta}^m$을 곱하는 것입니다. 그러면 $h$는 무게 $12m$인 모듈러 형식으로 바뀌고, 그 공간의 기저 $\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}$은 $\mathbf{\Delta}^m$으로 나누면 꼭 $\mathsf{j}^a$입니다. 아래의 증명은 뒤의 길을 갑니다.

## 증명

"계산 (n)"은 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 번호이다. $\mathbf{\Delta} = qV$는 [[modular-discriminant|모듈러 판별식]]의 (2)의 등식이고, 거기서 $V$는 $q$-전개를 가지며 $V(\infty) = 1$이다.

:::idea
$f = \mathbf{\Delta}^m h$는 무게 $12m$인 모듈러 형식이다. 이것을 $\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}$의 일차결합으로 쓰고 $\mathbf{\Delta}^m$으로 나눈다.
:::

:::hint
$f$가 $\infty$에서 유계인 것을 보일 때 $\mathbf{\Delta}^m = q^m V^m$으로 쓴다.
:::

:::hint
유일성: 두 다항함수의 차가 영함수가 아니면, $|w|$가 큰 모든 $w$에서 그 차의 값은 $0$이 아니다. $|\mathsf{j}(z)|$는 얼마든지 커진다.
:::

:::proof
$h_1(z) = q^m h(z)$로 두고 $f = \mathbf{\Delta}^m h$로 둔다.

**$f$는 무게 $12m$인 모듈러 형식이다.** $h_1$은 정칙이고, (가)에 의해 $h(z + 1) = h(z)$이므로 $h_1(z + 1) = h_1(z)$이다. (나)에 의해 $h_1$은 $\infty$에서 유계이므로 $q$-전개를 갖는다. $f = q^m V^m h = V^m h_1$이므로 계산 (1)에 의해 $f$도 $q$-전개를 갖고 상수항은
$$
f(\infty) = V(\infty)^m\,h_1(\infty) = h_1(\infty)
$$
이다. 특히 $f$는 정칙이고 $\infty$에서 유계이다. $\mathbf{\Delta}^m \in \mathbf{M}_{12m}$이므로([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (4)) $\gamma$의 아랫줄이 $(c, d)$이면 [[modular-form|모듈러 형식과 첨점 형식]]의 (1)과 (가)에 의해 $f(\gamma \cdot z) = (cz + d)^{12m} f(z)$이다. $\gamma$가 $T$, $S$일 때를 보면 $f \in \mathbf{M}_{12m}$이다.

**1과 2의 증명.** [[e4-e6-generate-modular-forms|E₄ 와 E₆ 이 만드는 기저]]의 (4)에 의해 $f = \sum_{a=0}^{m} c_a\,\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}$인 복소수 $c_0, \dots, c_m$이 있고 $c_m = f(\infty)$이다. $\mathbf{\Delta}^m$의 모든 값은 $0$이 아니므로 양변을 $\mathbf{\Delta}^m$으로 나누면 모든 $z$에서
$$
\begin{aligned}
h(z) &= \sum_{a=0}^{m} c_a \left(\frac{\mathbf{E}_4(z)^3}{\mathbf{\Delta}(z)}\right)^{a} \\
&= \sum_{a=0}^{m} c_a\,\mathsf{j}(z)^a
\end{aligned}
$$
이다. 곧 $P(w) = \sum_{a=0}^{m} c_a w^a$으로 두면 $h = P \circ \mathsf{j}$이고, $P$는 영함수이거나 $\deg P \le m$이다([[growth-of-complex-polynomial|복소 다항함수의 증가와 계수의 유일성]]의 (3)의 (i)). $P$의 $z^m$의 계수는 $c_m = f(\infty) = h_1(\infty)$이다. 이것이 $0$이 아니면 $\deg P = m$이다.

유일성을 보인다. 복소 다항함수 $Q$도 $h = Q \circ \mathsf{j}$라 하고 $R = P - Q$라 하자. $R$은 복소 다항함수이고 모든 $z \in \mathfrak{H}$에서 $R(\mathsf{j}(z)) = 0$이다. $R$이 영함수가 아니라고 하자. $\deg R = 0$이면 $R$의 값은 $0$이 아닌 상수이므로 모순이다. $\deg R \ge 1$이면 증가의 어림(같은 항목의 (1)의 (iii))에 의해 실수 $L$이 있어 $|w| \ge L$인 모든 $w$에서 $|R(w)| \ge 1$이다. [[j-function|j-함수]]의 (5)에 의해 $|\mathsf{j}(z)| > L$인 $z$가 있으므로 그 점에서 $|R(\mathsf{j}(z))| \ge 1$이 되어 모순이다. 따라서 $R$은 영함수이고 $P = Q$이다.

**3의 증명.** $h_1$의 계수가 모두 정수라 하자. $\mathbf{\Delta}$의 계수는 정수이고([[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (2)) $V$의 계수는 $\mathbf{\Delta}$의 계수를 한 칸 당긴 것이므로(계산 (4)) 정수이다. 계산 (1)에 의해 $f = V^m h_1$의 계수도 정수이고, $\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}$의 계수도 정수이다([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)). 또 $\mathbf{E}_4^{3a}\mathbf{\Delta}^{m-a}$에서 $q^{m-a}$의 계수는 $1$이고 그보다 낮은 거듭제곱의 계수는 $0$이다. $f$의 $q^{m-a}$의 계수를 견주면, 번호가 $a$보다 작은 항은 $q^{m-a}$의 계수가 $0$이므로
$$
\begin{aligned}
c_a &= (f\text{의 } q^{m-a}\text{의 계수}) \\
&\quad - \sum_{a < b \le m} c_b\,u_{b,a}
\end{aligned}
$$
이다. 여기서 $u_{b,a}$는 $\mathbf{E}_4^{3b}\mathbf{\Delta}^{m-b}$의 $q^{m-a}$의 계수이고 정수이다. 따라서 $c_m, c_{m-1}, \dots, c_0$이 차례로 정수이다.

**4의 증명.** $P(w) = \sum_{a=0}^{m} c_a w^a$으로 쓸 수 있다(없는 계수는 $0$으로 둔다). $P \circ \mathsf{j} = \sum_{a=0}^{m} c_a\,\mathsf{j}^a$은 정칙함수의 합과 곱이므로 정칙이고([[complex-derivative-rules|복소 미분의 법칙]]의 (3)), j-함수의 (1)에 의해 (가)를 만족한다. $g(z) = q\,\mathsf{j}(z)$로 두면 j-함수의 (2)에 의해 $g$는 $q$-전개를 갖고
$$
q^m P(\mathsf{j}(z)) = \sum_{a=0}^{m} c_a\,q^{m-a}\,g(z)^a
$$
이다. 오른쪽은 $q$-전개를 갖는 함수들의 합과 곱이므로 $q$-전개를 갖고, 따라서 $\infty$에서 유계이다. (나)가 성립한다.
:::

## 예시와 반례

:::example[q⁻² 으로 시작하는 함수]
$\mathsf{j}(z) = q^{-1} + 744 + 196884q + \cdots$을 제곱하면 $q^{-2} + 1488q^{-1} + 947304 + \cdots$입니다. 상수항은 $744^2 + 2 \cdot 196884 = 947304$입니다. $q^{-1}$의 항과 상수항을 지우면
$$
\begin{aligned}
&\mathsf{j}(z)^2 - 1488\,\mathsf{j}(z) + 159768 \\
&\quad = q^{-2} \\
&\qquad + (q\text{의 양의 거듭제곱의 항들})
\end{aligned}
$$
입니다. $1488 \cdot 744 - 947304 = 159768$이기 때문입니다. $q^{-2}$으로 시작하고 $q^{-1}$의 항과 상수항이 없는 함수로서 조건 (가)를 만족하고 정칙인 것은 이것 하나입니다. 둘이 있으면 그 차는 $m = 0$일 때의 정리에 의해 상수함수이고, 상수항이 $0$이기 때문입니다.
:::

:::counterexample[(나)를 뺀 $\exp(\mathsf{j}(z))$]
$h(z) = \exp(\mathsf{j}(z))$는 정칙이고 (가)를 만족하지만 $\mathsf{j}$의 다항식이 아닙니다. $h = P \circ \mathsf{j}$라 합시다. $z = it$($t \ge 1$)에서 $\mathsf{j}(z)$는 양수인 실수 $\mathbf{E}_4(it)^3/\mathbf{\Delta}(it)$이고 $t$가 커질 때 얼마든지 커집니다. $P$가 영함수이거나 $\deg P \le d$라 하고 $C$를 $P$의 계수의 절댓값의 합이라 하면, $x = \mathsf{j}(it) \ge 1$인 모든 $t$에서 $\exp(x) = |P(x)| \le C x^d$입니다. 그런데 $x > 0$이면 $\exp(x) \ge \frac{x^{d+1}}{(d+1)!}$이므로([[exponential-power-series|지수함수의 멱급수]]의 (3)) $x \le C\,(d + 1)!$이 됩니다. $x$가 얼마든지 커지므로 이것은 불가능합니다.
:::

## 확인 질문

:::check[$m = 0$이면 정리는 무엇을 말하는가?]
(나)는 $h$ 자신이 $\infty$에서 유계라는 말이고, (1)은 $h$가 영함수이거나 차수 $0$인 다항함수에 $\mathsf{j}$를 넣은 것, 곧 상수함수라는 말입니다. [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (3)과 같은 결론입니다.
:::

:::check[$\mathbf{E}_4^6/\mathbf{\Delta}^2$과 $\mathbf{E}_6^4/\mathbf{\Delta}^2$을 $\mathsf{j}$의 다항식으로 쓰면?]
앞의 것은 $\mathsf{j}^2$이고, 뒤의 것은 $\mathbf{E}_6^2/\mathbf{\Delta} = \mathsf{j} - 1728$을 제곱한 $(\mathsf{j} - 1728)^2$입니다. 둘 다 $q^2$을 곱하면 상수항이 $1$이고, 다항식의 차수는 $2$, 최고차계수는 $1$입니다.
:::
