---
title: j-함수
title_en: The j-Function
aliases: [𝗃, 모듈러 불변량, j-function, modular invariant]
kind: definition
field: number-theory
msc: ["11F03"]
level: undergrad
proof: full
summary: "𝐄₄ 의 세제곱을 𝚫 로 나눈 함수 𝗃 를 정한다. 𝗃 는 상반평면에서 정칙이고 SL₂(ℤ) 의 작용으로 값이 바뀌지 않으며, q 를 곱하면 계수가 모두 정수인 q-전개를 갖는다. 𝗃(i) = 1728, 𝗃(ρ) = 0 이고, 허수축과 기본 영역의 경계에서는 값이 실수이다."
requires: [laws-of-exponential-function, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-conjugate, complex-derivative-rules, moebius-action-on-upper-half-plane, modular-group-is-a-free-product, upper-half-plane, equivalent-points-in-fundamental-domain, q-expansion, operations-on-q-expansions, modular-form, products-of-modular-forms, q-expansion-of-eisenstein-series, eisenstein-series-examples, weight-zero-modular-forms-are-constant, fundamental-domain-of-sl2z, modular-discriminant, discriminant-is-a-cusp-form, ramanujan-tau-function, discriminant-from-e4-and-e6]
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.9절 Modular Functions and Complex Multiplication, p.26–27; Examples 와 Exercise 3.37 의 1, p.28"
    checked: original
    note: "정의와 (2)의 처음 계수의 근거이다. p.28 의 표에 j((1 + i√3)/2) = 0 과 j(i) = 1728 이 있다. 출처는 증명을 적지 않는다. (4)의 실수인 값에 해당하는 예도 그 표에 여럿 있고, 예 'z = 2i 에서의 어림'의 값 j(2i) = 287496 도 그 표에 있다. 표는 값마다 1728 과의 차를 수의 제곱에 작은 정수를 곱한 꼴로도 적는다. Exercise 3.37 의 1 은 j((−1 + i√163)/2) 의 값에서 1/q 을 빼며 처음 계수들을 짐작하게 한다. 같은 예시의 어림과 방향이 거꾸로인 셈이다."
  - ref: stein-modular-forms
    loc: "9.4.1.1소절 The j-invariant, p.170"
    checked: original
    note: "'has integer Fourier coefficients' 라고 적고 증명은 다른 책(Serre)을 가리킨다. 같은 곳에 j 가 무게 0 이고 상반평면에서 정칙이며 ∞ 에서 단순극을 갖는다는 말도 있다. (1)과 (2)의 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 군 $SL_2(\mathbb{Z})$는 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]], 그 작용 $\gamma \cdot z$는 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 것이다. 정규화한 아이젠슈타인 급수 $\mathbf{E}_4$, $\mathbf{E}_6$은 [[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]], 함수 $\mathbf{\Delta}$는 [[modular-discriminant|모듈러 판별식]], $q$-전개와 상수항은 [[q-expansion|주기함수의 q-전개]]의 것이다. $SL_2(\mathbb{Z})$-동치와 점 $\rho = \exp(2\pi i/3)$은 [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이고, "실수"는 허수부가 $0$인 복소수도 가리킨다([[complex-field|복소수체]]). $z \in \mathfrak{H}$에 대하여 $q = \exp(2\pi i z)$로 쓴다.

**정의.** $\mathbf{\Delta}$의 모든 값은 $0$이 아니다. $z$에서의 값이
$$
\mathsf{j}(z) = \frac{\mathbf{E}_4(z)^3}{\mathbf{\Delta}(z)}
$$
인 함수 $\mathsf{j} : \mathfrak{H} \to \mathbb{C}$를 **$\mathsf{j}$-함수**($\mathsf{j}$-function)라 한다.

다음이 성립한다. 아래에서 $z \in \mathfrak{H}$이다.

1. (정칙이고 불변) $\mathsf{j}$는 정칙함수이고, 모든 $\gamma \in SL_2(\mathbb{Z})$에서 $\mathsf{j}(\gamma \cdot z) = \mathsf{j}(z)$이다. 특히 $\mathsf{j}(z + 1) = \mathsf{j}(z)$이고 $\mathsf{j}(-1/z) = \mathsf{j}(z)$이다.
2. (계수) $z$에서의 값이 $q\,\mathsf{j}(z)$인 함수는 $q$-전개를 갖고, 그 계수 $(b_n)_{n \ge 0}$은 모두 정수이며
   $$
   \begin{aligned}
   b_0 &= 1, & b_1 &= 744, \\
   b_2 &= 196884, & b_3 &= 21493760
   \end{aligned}
   $$
   이다. 따라서 모든 $z$에서
   $$
   \mathsf{j}(z) = q^{-1} + 744 + \sum_{n=1}^{\infty} b_{n+1}\,q^n
   $$
   이다.
3. (특별한 값) 모든 $z$에서
   $$
   \mathsf{j}(z) - 1728 = \frac{\mathbf{E}_6(z)^2}{\mathbf{\Delta}(z)}
   $$
   이다. $z$가 $i$와 $SL_2(\mathbb{Z})$-동치이면 $\mathsf{j}(z) = 1728$이고, $\rho$와 $SL_2(\mathbb{Z})$-동치이면 $\mathsf{j}(z) = 0$이다. 특히 $\mathsf{j}(i) = 1728$이고 $\mathsf{j}(\rho) = \mathsf{j}(\rho + 1) = 0$이다.
4. (켤레와 실수인 값) $\mathsf{j}(-\overline{z}) = \overline{\mathsf{j}(z)}$이다. $\operatorname{Re} z = 0$이거나 $|\operatorname{Re} z| = 1/2$이거나 $|z| = 1$이면 $\mathsf{j}(z)$는 실수이다.
5. (위쪽에서 커진다) 모든 실수 $L$에 대하여 실수 $Y$가 있어, $\operatorname{Im} z \ge Y$인 모든 $z$에서 $|\mathsf{j}(z)| > L$이다. 특히 $\mathsf{j}$는 상수함수가 아니고 $\infty$에서 유계가 아니다.
:::

:::english
The upper half-plane $\mathfrak{H}$, the group $SL_2(\mathbb{Z})$ and its action $\gamma \cdot z$ are those of the entries on the upper half-plane, on the modular group as a free product, and on the action of $SL_2(\mathbb{Z})$ on the upper half-plane. The normalized Eisenstein series $\mathbf{E}_4$, $\mathbf{E}_6$ are those of the entry on the $q$-expansion of Eisenstein series, the function $\mathbf{\Delta}$ that of the entry on the modular discriminant, and $q$-expansions and constant terms those of the entry on $q$-expansions. $SL_2(\mathbb{Z})$-equivalence and the point $\rho = \exp(2\pi i/3)$ are those of the entry on equivalent points in the fundamental domain, and the conjugate $\overline{z}$ is that of the entry on complex conjugates; "real" also refers to a complex number with imaginary part $0$. For $z \in \mathfrak{H}$ write $q = \exp(2\pi i z)$.

**Definition.** No value of $\mathbf{\Delta}$ is $0$. The function $\mathsf{j} : \mathfrak{H} \to \mathbb{C}$ given by
$$
\mathsf{j}(z) = \frac{\mathbf{E}_4(z)^3}{\mathbf{\Delta}(z)}
$$
is called the **$\mathsf{j}$-function**.

The following hold. Below, $z \in \mathfrak{H}$.

1. (Holomorphic and invariant) $\mathsf{j}$ is holomorphic, and $\mathsf{j}(\gamma \cdot z) = \mathsf{j}(z)$ for every $\gamma \in SL_2(\mathbb{Z})$. In particular $\mathsf{j}(z + 1) = \mathsf{j}(z)$ and $\mathsf{j}(-1/z) = \mathsf{j}(z)$.
2. (Coefficients) The function with value $q\,\mathsf{j}(z)$ at $z$ has a $q$-expansion; its coefficients $(b_n)_{n \ge 0}$ are all integers, and
   $$
   \begin{aligned}
   b_0 &= 1, & b_1 &= 744, \\
   b_2 &= 196884, & b_3 &= 21493760.
   \end{aligned}
   $$
   Hence, for all $z$,
   $$
   \mathsf{j}(z) = q^{-1} + 744 + \sum_{n=1}^{\infty} b_{n+1}\,q^n.
   $$
3. (Special values) For all $z$,
   $$
   \mathsf{j}(z) - 1728 = \frac{\mathbf{E}_6(z)^2}{\mathbf{\Delta}(z)}.
   $$
   If $z$ is $SL_2(\mathbb{Z})$-equivalent to $i$, then $\mathsf{j}(z) = 1728$; if it is $SL_2(\mathbb{Z})$-equivalent to $\rho$, then $\mathsf{j}(z) = 0$. In particular $\mathsf{j}(i) = 1728$ and $\mathsf{j}(\rho) = \mathsf{j}(\rho + 1) = 0$.
4. (Conjugation and real values) $\mathsf{j}(-\overline{z}) = \overline{\mathsf{j}(z)}$. If $\operatorname{Re} z = 0$ or $|\operatorname{Re} z| = 1/2$ or $|z| = 1$, then $\mathsf{j}(z)$ is real.
5. (Growth towards the top) For every real number $L$ there is a real number $Y$ such that $|\mathsf{j}(z)| > L$ for all $z$ with $\operatorname{Im} z \ge Y$. In particular $\mathsf{j}$ is not constant and is not bounded at infinity.
:::

## 직관

무게가 같은 두 모듈러 형식을 나누면 $(cz + d)^k$이 위아래에서 지워져, $SL_2(\mathbb{Z})$가 점을 옮겨도 값이 바뀌지 않는 함수가 됩니다. $\infty$에서까지 유계이면 그런 함수는 [[weight-zero-modular-forms-are-constant|상수]]뿐입니다. 상수가 아닌 것을 얻으려면 유계라는 조건을 버려야 하고, 그 한 가지 방법이 분모로 $\mathbf{\Delta}$를 쓰는 것입니다. $\mathbf{\Delta}$는 $\mathfrak{H}$ 안에서 $0$이 되지 않아 몫이 정칙이고, $\operatorname{Im} z$가 커질 때 $q$와 같은 빠르기로만 $0$에 가까워지므로 몫은 $q^{-1}$과 같은 빠르기로 커집니다.

분자는 상수항이 $0$이 아닌 무게 $12$인 형식이면 됩니다. $\mathbf{E}_4^3$을 고르면 $\rho$에서의 값이 $0$이 되고, $\mathbf{E}_6^2$을 고른 몫과는 상수 $1728$만큼만 다릅니다.

이름의 $\mathsf{j}$는 관습이고, 이 사이트에서는 허수단위나 첨자와 헷갈리지 않도록 글꼴을 달리해 이 함수에만 씁니다.

## 증명

"계산 (n)"은 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 번호이다.

:::idea
성질은 모두 $\mathbf{E}_4$와 $\mathbf{\Delta}$에서 물려받는다. (2)는 $\mathbf{\Delta} = qV$로 쓰고 $V$로 나누는 계산이고, (4)는 $-\overline{z}$가 $z$와 동치인 때를 찾는 것이다.
:::

:::hint
$q\,\mathsf{j}(z)$를 $g(z)$라 하면 $gV = \mathbf{E}_4^3$이다. 계수를 견주면 $g$의 계수가 앞에서부터 차례로 정해진다.
:::

:::hint
$|z| = 1$이면 $-1/z$은 무엇인가?
:::

:::proof
**1의 증명.** $\mathbf{E}_4^3 \in \mathbf{M}_{12}$이고([[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (2)) $\mathbf{\Delta} \in \mathbf{M}_{12}$이다([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (2)). $\mathbf{\Delta}$는 정칙이고 모든 값이 $0$이 아니므로([[modular-discriminant|모듈러 판별식]]의 (1)) 몫 $\mathsf{j}$는 정칙함수이다([[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iv)). $\gamma$의 아랫줄이 $(c, d)$이면 [[modular-form|모듈러 형식과 첨점 형식]]의 (1)에 의해
$$
\begin{aligned}
\mathsf{j}(\gamma \cdot z) &= \frac{(cz + d)^{12}\,\mathbf{E}_4(z)^3}{(cz + d)^{12}\,\mathbf{\Delta}(z)} \\
&= \mathsf{j}(z)
\end{aligned}
$$
이다. $\gamma$가 $T$, $S$일 때가 뒤의 두 등식이다([[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (8)).

**2의 증명.** 모듈러 판별식의 (2)의 함수 $V$에서 $\mathbf{\Delta}(z) = q\,V(z)$이고 $V(\infty) = 1$이다. $\mathbf{\Delta}(z) \ne 0$이므로 $V(z) \ne 0$이다. $g(z) = q\,\mathsf{j}(z)$로 두면
$$
g(z) = \frac{\mathbf{E}_4(z)^3}{V(z)}
$$
이다. $\mathbf{E}_4^3$과 $V$의 상수항은 둘 다 $1$이므로 $\infty$에서의 차수가 둘 다 $0$이고, 계산 (6)에 의해 $g$는 $q$-전개를 갖는다. $\mathbf{E}_4^3$, $V$, $g$의 계수를 각각 $a_n$, $v_n$, $b_n$이라 하자. $a_n$은 정수이다([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)와 계산 (1)). $V$의 $n$번째 계수는 $\mathbf{\Delta}$의 $(n + 1)$번째 계수 $\boldsymbol{\tau}(n + 1)$이고(계산 (4)), 이것은 정수이다([[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (2)). $gV = \mathbf{E}_4^3$이고 $v_0 = 1$이므로 계산 (1)의 (ii)에 의해 $0$ 이상인 모든 $n$에서
$$
b_n = a_n - \sum_{k=1}^{n} v_k\,b_{n-k}
$$
이다($n = 0$이면 합은 빈 합이다). 오른쪽에는 번호가 $n$보다 작은 $b$만 있으므로 귀납법으로 모든 $b_n$이 정수이다.

[[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (2)에 의해 $a_0, \dots, a_3$은 $1$, $720$, $179280$, $16954560$이고, [[ramanujan-tau-function|라마누잔 τ 함수]]의 (3)에 의해 $v_0, \dots, v_3$은 $1$, $-24$, $252$, $-1472$이다. 따라서 $b_0 = 1$이고
$$
\begin{aligned}
b_1 &= 720 + 24 = 744, \\
b_2 &= 179280 + 24 \cdot 744 - 252 \\
&= 196884, \\
b_3 &= 16954560 + 24 \cdot 196884 \\
&\quad - 252 \cdot 744 + 1472 \\
&= 21493760
\end{aligned}
$$
이다. $g(z) = \sum_{n=0}^{\infty} b_n q^n$의 양변에 $q^{-1}$을 곱하면 마지막 등식을 얻는다.

**3의 증명.** $1728\,\mathbf{\Delta} = \mathbf{E}_4^3 - \mathbf{E}_6^2$이므로(1728Δ = E₄³ − E₆² 의 (1)) 양변을 $\mathbf{\Delta}$로 나누면 등식을 얻는다. 아이젠슈타인 급수의 예의 (3)에 의해, 무게 $6$이 $4$의 배수가 아니므로 $i$와 동치인 $z$에서 $\mathbf{E}_6(z) = 0$이고, 무게 $4$가 $6$의 배수가 아니므로 $\rho$와 동치인 $z$에서 $\mathbf{E}_4(z) = 0$이다. $\rho + 1 = T \cdot \rho$는 $\rho$와 동치이다.

**4의 증명.** $\mathbf{E}_4(-\overline{z}) = \overline{\mathbf{E}_4(z)}$이고(아이젠슈타인 급수의 q-전개의 (3)) $\mathbf{\Delta}(-\overline{z}) = \overline{\mathbf{\Delta}(z)}$이므로(모듈러 판별식의 (4)) $\mathsf{j}(-\overline{z}) = \overline{\mathsf{j}(z)}$이다([[complex-conjugate|켤레복소수]]의 (2)). 그러므로 $\mathsf{j}(-\overline{z}) = \mathsf{j}(z)$이면 $\mathsf{j}(z)$는 자기 켤레와 같아 실수이다(같은 항목의 (4)).

- $\operatorname{Re} z = 0$이면 $-\overline{z} = z$이다.
- $\operatorname{Re} z = 1/2$이면 $-\overline{z} = z - 1$이고, $\operatorname{Re} z = -1/2$이면 $-\overline{z} = z + 1$이다.
- $|z| = 1$이면 $z\overline{z} = 1$이므로 $-\overline{z} = -1/z$이다.

어느 경우든 (1)에 의해 $\mathsf{j}(-\overline{z}) = \mathsf{j}(z)$이다.

**5의 증명.** (2)의 함수 $g$는 $g(\infty) = 1$이므로 [[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)에 의해 실수 $Y_1$이 있어 $\operatorname{Im} z \ge Y_1$이면 $|g(z) - 1| < 1/2$이고, 이때 $|g(z)| > 1/2$이다. $Y = \max\{Y_1, |L|\}$로 두고 $\operatorname{Im} z \ge Y$라 하자. $|q| = \exp(-2\pi \operatorname{Im} z)$이고(그 항목의 (1)) 모든 실수 $x$에서 $\exp(x) \ge 1 + x$이므로([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4))
$$
\begin{aligned}
|\mathsf{j}(z)| &= \frac{|g(z)|}{|q|} \\
&> \frac{1}{2}\exp(2\pi \operatorname{Im} z) \\
&\ge \frac{1}{2}(1 + 2\pi |L|) \\
&> |L| \ge L
\end{aligned}
$$
이다. $\mathsf{j}$가 상수함수이거나 $\infty$에서 유계이면, 어떤 실수 $L$과 허수부가 충분히 큰 모든 $z$에서 $|\mathsf{j}(z)| \le L$이 되어 방금 보인 것에 어긋난다.
:::

## 예시와 반례

:::example[z = 2i 에서의 어림]
$q = \exp(-4\pi)$는 약 $3.4873 \times 10^{-6}$이고 $q^{-1}$은 약 $286751.31$입니다. 여기에 $744$를 더하면 약 $287495.31$이고, $196884\,q$는 약 $0.6866$이므로 셋을 더한 값은 약 $287496.00$입니다. $n = 2$인 항 $21493760\,q^2$은 약 $0.00026$입니다. 허수부가 $2$만 되어도 처음 세 항이 값을 거의 정합니다.
:::

:::counterexample[$\mathbf{E}_4^3/\mathbf{E}_6^2$]
이것도 무게가 같은 두 형식의 몫이지만 $\mathfrak{H}$ 위의 함수가 되지 않습니다. $\mathbf{E}_6(i) = 0$이어서 $i$에서 분모가 $0$입니다. $\mathsf{j}$의 정의에서 분모로 $\mathbf{\Delta}$를 쓴 것은 $\mathbf{\Delta}$에 영점이 없기 때문입니다.
:::

:::counterexample[모듈러 형식이 아닌 $\mathsf{j}$]
$\mathsf{j}$는 정칙이고 (1)의 등식을 만족하지만 모듈러 형식이 아닙니다. (5)에 의해 $\infty$에서 유계가 아니기 때문입니다. [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]라는 정리에서 $\infty$에서 유계라는 가정을 뺄 수 없다는 것을 보여 주는 예입니다.
:::

## 확인 질문

:::check[$\mathsf{j}\bigl(\frac{3 + 4i}{5}\bigr)$는 실수인가?]
그렇습니다. $\bigl|\frac{3 + 4i}{5}\bigr| = 1$이므로 (4)에 의해 실수입니다. 이 점은 $\operatorname{Re} z = \frac{3}{5} > \frac{1}{2}$이라 [[fundamental-domain-of-sl2z|기본 영역]]의 점은 아닙니다. (4)는 $\mathfrak{H}$의 모든 점에 대한 진술입니다.
:::

:::check[$\mathsf{j}(z) = 0$인 것은 정확히 어떤 때인가? $\mathbf{E}_4$의 말로 답하라.]
$\mathbf{\Delta}(z) \ne 0$이므로 $\mathsf{j}(z) = 0$인 것은 정확히 $\mathbf{E}_4(z) = 0$일 때입니다. 같은 까닭으로 (3)에 의해 $\mathsf{j}(z) = 1728$인 것은 정확히 $\mathbf{E}_6(z) = 0$일 때입니다.
:::
