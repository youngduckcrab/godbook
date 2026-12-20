---
title: 차원과 서로소인 켤레류에서의 지표
title_en: Characters on a Conjugacy Class Coprime to the Dimension
aliases: [켤레류의 크기와 차원이 서로소이면, 지표가 0 이거나 스칼라로 작용한다, character vanishes or acts as a scalar, Burnside's character lemma]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 기약 표현 V 와 원소 g 에서, g 의 켤레류의 원소의 개수와 dim V 가 서로소이면 χ_V(g) = 0 이거나 ρ(g) 가 1 의 거듭제곱근 ε 의 스칼라배 ε i_V 이다. 베주 항등식으로 χ_V(g)/dim V 를 류합의 스칼라와 지표의 값의 정수 계수 결합으로 써서 대수적 정수임을 보이고, 1 의 거듭제곱근의 평균에 관한 정리를 쓴다.
requires: [finite-set, number-of-elements-is-unique, divisibility, greatest-common-divisor, bezout-identity, group, conjugacy-class, order-of-an-element, homomorphism-kernel-and-image, complex-field, modulus-of-complex-number, roots-of-unity, finite-sums-in-a-ring, vector-space-over-a-field, basis-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, trace-of-linear-map-over-a-field, representation-of-a-group, irreducible-representation, character-of-a-representation, irreducible-representations-of-abelian-groups, central-character-is-integral, algebraic-integer, algebraic-integers-form-a-ring, character-values-are-algebraic-integers, average-of-roots-of-unity, averages-of-roots-of-unity-that-are-algebraic-integers, representation-examples, schur-lemma-consequences, character-table-of-s3]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.5 Burnside’s Theorem, Theorem 4.21 과 그 증명, p.52–53"
    checked: original
    note: "Theorem 4.21 은 기약 표현 V 와 gcd(|C|, dim(V)) = 1 인 켤레류 C 에 대해 모든 g ∈ C 에서 χ_V(g) = 0 이거나 g 가 V 위에 스칼라로 작용한다고 진술한다. (1)과 같은 진술이고, 이 항목은 그 스칼라가 μ_m(m = ord g)의 원소라는 것을 진술에 둔다. 출처의 증명은 ρ_V(g) 의 고윳값 ε_1, …, ε_n 이 1 의 거듭제곱근이라 χ_V(g) 가 대수적 정수이고, Proposition 4.17 에 의해 |C|χ_V(g)/n 이 대수적 정수이며, a|C| + bn = 1 인 정수 a, b 가 있으므로 χ_V(g)/n 이 대수적 정수라고 적은 뒤 Lemma 4.22 를 쓰고, 고윳값이 모두 같으면 ρ_V(g) 가 대각화 가능하므로 스칼라라고 한다. 이 항목의 증명의 길과 같다. 이 항목은 χ_V(g)/n = aλ_C + bχ_V(g) 의 식을 적고, Proposition 4.17 의 λ 를 류합의 스칼라는 대수적 정수 항목의 λ_C 로, 대각화를 아벨군의 기약 표현 항목의 (4)의 대각 기저로 인용한다. (2)의 (ii)와 (iii)은 출처 Theorem 4.23 의 증명(p.54)이 'g (and hence any element of C) acts by a scalar in V' 라고 쓰고 ab⁻¹(a, b ∈ C)가 생성하는 부분군이 V 에 자명하게 작용한다고 하는 대목에서 쓰는 사실과 같은 내용이다."
  - ref: singh-representation-theory-of-finite-groups
    loc: "16장 Burnside’s pq Theorem, Lemma 16.2 와 그 증명, p.73–74; 12장 12.2절, Example 12.6 (p.57)"
    checked: original
    note: "Lemma 16.2 는 r_j 와 n_i 가 서로소이면 ρ_i(g_j) 가 ρ_i(G) 의 중심에 있거나 tr(ρ_i(g_j)) = χ_i(g_j) = 0 이라고 진술한다. 이 항목의 (1)은 '중심에 있다' 대신 '스칼라배이다'로 진술한다. 출처의 증명은 ρ_i(g_j) 를 대각행렬 diag{ω_1, …, ω_{n_i}} 로 두고 |χ_i(g_j)/n_i| ≤ 1 을 적은 뒤, 절댓값이 1 이면 ω_1 = ⋯ = ω_{n_i} 라서 행렬이 중심에 있고, 1 보다 작으면 r_j l + n_i m = 1 인 정수 l, m 으로 lλ_ij = α − mχ_i(g_j) 를 얻어 α = χ_i(g_j)/n_i 가 대수적 정수이며, 원분체의 갈루아 군의 원소들의 상의 곱 N(α) 로 α = 0 을 보인다. 정수 계수 결합으로 α 가 대수적 정수임을 보이는 단계는 이 항목의 증명과 같은 발상이다. 이 항목은 절댓값으로 경우를 나누지 않고 대수적 정수인 1 의 거듭제곱근의 평균 항목을 한 번 인용한다. 출처 Example 12.6(p.57)은 S₃ 의 호환의 켤레류의 원소가 3 개이고 2차원 기약 지표의 호환에서의 값이 a = 0 이라고 구한다. 예시 '$S_3$의 호환과 $2$차원 기약 표현'과 같은 대상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이다. 표현과 그 차원, $\rho(g)v$는 [[representation-of-a-group|군의 표현]], 기약 표현은 [[irreducible-representation|기약 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 켤레류 $\operatorname{cl}(g)$는 [[conjugacy-class|켤레류]], 핵 $\operatorname{Ker}$는 [[homomorphism-kernel-and-image|준동형의 핵과 상]], 위수 $\operatorname{ord}(g)$는 [[order-of-an-element|원소의 위수]]의 것이다. 체 $\mathbb{C}$와 함수 $\iota$는 [[complex-field|복소수체]], 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], $\mu_m$은 [[roots-of-unity|1 의 n제곱근]], 최대공약수 $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이고, 항등함수 $i_V$와 스칼라배 $\varepsilon\, i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 $L(V, V)$에서의 것이다.

아래에서 $(V, \rho)$는 $G$의 기약 표현이고 $n = \dim_{\mathbb{C}} V$이며(기약 표현은 $V \ne \{0_V\}$이므로 $n \ge 1$이다), $g \in G$, $m = \operatorname{ord}(g)$, $C = \operatorname{cl}(g)$이다.

1. (두 경우) $\gcd(|C|, n) = 1$이면, $\chi_V(g) = 0$이거나 $\rho(g) = \varepsilon\, i_V$인 $\varepsilon \in \mu_m$이 있다. 두 경우는 함께 일어나지 않는다.
2. (스칼라로 작용할 때) $\varepsilon \in \mu_m$이고 $\rho(g) = \varepsilon\, i_V$라 하자. 이 (2)에는 $\gcd(|C|, n) = 1$을 가정하지 않는다.
   - (i) $\chi_V(g) = \iota(n)\,\varepsilon$이고 $|\chi_V(g)| = n$이다. 따라서 $\chi_V(g) \ne 0$이다.
   - (ii) 모든 $x \in G$에서 $\rho(g) \circ \rho(x) = \rho(x) \circ \rho(g)$이고 $\rho(gxg^{-1}x^{-1}) = i_V$이다. 곧 $gxg^{-1}x^{-1} \in \operatorname{Ker} \rho$이다.
   - (iii) 모든 $h \in C$에서 $\rho(h) = \varepsilon\, i_V$이다.
:::

:::english
Let $G$ be a finite group, $(V, \rho)$ an irreducible representation of $G$ with $n = \dim V$, $g \in G$, $m = \operatorname{ord}(g)$ and $C$ the conjugacy class of $g$.

1. (Two cases) If $\gcd(|C|, n) = 1$, then either $\chi_V(g) = 0$ or $\rho(g) = \varepsilon\, \mathrm{id}_V$ for some $\varepsilon \in \mu_m$. The two cases do not occur together.
2. (Acting by a scalar) Suppose $\varepsilon \in \mu_m$ and $\rho(g) = \varepsilon\, \mathrm{id}_V$ (no coprimality assumed).
   - (i) $\chi_V(g) = n\varepsilon$ and $|\chi_V(g)| = n$; in particular $\chi_V(g) \ne 0$.
   - (ii) For every $x \in G$, $\rho(g)$ commutes with $\rho(x)$ and $\rho(gxg^{-1}x^{-1}) = \mathrm{id}_V$; that is, $gxg^{-1}x^{-1} \in \ker \rho$.
   - (iii) $\rho(h) = \varepsilon\, \mathrm{id}_V$ for every $h \in C$.
:::

## 직관

[[central-character-is-integral|류합의 스칼라는 대수적 정수]]는 $|C| \cdot \chi_V(g)$를 $n$으로 나눈 수 $\lambda_C$가 대수적 정수라고 말합니다. 지표의 값 $\chi_V(g)$ 자신도 대수적 정수입니다. 그런데 우리가 알고 싶은 것은 $|C|$를 곱하지 않은 $\chi_V(g)/n$입니다. $|C|$와 $n$이 서로소이면 $a|C| + bn = 1$인 정수 $a$, $b$가 있어서
$$
\begin{aligned}
\frac{\chi_V(g)}{n} &= a \cdot \frac{|C|\,\chi_V(g)}{n} \\
&\quad + b \cdot \chi_V(g)
\end{aligned}
$$
이 되고, 오른쪽은 대수적 정수 둘의 정수 계수 결합이므로 대수적 정수입니다. $|C|$라는 군쪽의 수가 걸림돌이었는데, 서로소라는 조건이 그것을 지워 줍니다.

한편 $\rho(g)$는 1 의 거듭제곱근 $\lambda_1, \dots, \lambda_n$을 대각성분으로 하는 대각행렬로 쓸 수 있으므로 $\chi_V(g)/n$은 1 의 거듭제곱근 $n$개의 평균입니다. [[averages-of-roots-of-unity-that-are-algebraic-integers|대수적 정수인 1 의 거듭제곱근의 평균]]에 의해 그 평균이 대수적 정수이면 합이 $0$이거나 $\lambda_k$가 모두 같습니다. 모두 같으면 대각행렬이 $\varepsilon I_n$이므로 $\rho(g)$는 스칼라배입니다.

스칼라배로 작용하는 원소는 모든 $\rho(x)$와 교환되므로 교환자 $gxg^{-1}x^{-1}$는 핵에 들어갑니다. 이것이 다음 항목에서 정규부분군을 만드는 실마리입니다.

## 증명

:::idea
베주 항등식으로 $\iota(n)^{-1}\chi_V(g)$를 $\lambda_C$와 $\chi_V(g)$의 정수 계수 결합으로 써서 대수적 정수임을 보이고, $\rho(g)$의 대각 기저에서 지표의 값을 1 의 거듭제곱근의 합으로 본 뒤 평균에 관한 정리를 씁니다. (2)는 스칼라배가 선형사상과 교환된다는 계산입니다.
:::

:::hint
$\gcd(|C|, n) = 1$에서 $a|C| + bn = 1$을 얻고, 양변을 $\iota$로 옮겨 $\alpha = \iota(n)^{-1}\chi_V(g)$에 곱해 보십시오. $\iota(|C|)\,\alpha$가 무엇인지는 류합의 스칼라의 (2)의 (i)이 알려 줍니다.
:::

:::proof
정수에서 복소수로의 함수 $\iota$는 [[algebraic-integer|대수적 정수]]의 첫 문단에 의해 $1$을 $1$로 보내는 환 준동형이고, $n \ge 1$이므로 복소수체의 (2)의 (i)에 의해 $\iota(n) \ne 0$이다.

**(2)의 (i).** 지표의 정의([[character-of-a-representation|표현의 지표]])와 [[trace-of-linear-map-over-a-field|선형사상의 대각합]]의 (3)의 (iii)에 의해 $\chi_V(g) = \operatorname{tr}(\varepsilon\, i_V) = n \cdot \varepsilon$이다. [[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (iv)에 의해 $n \cdot \varepsilon = \sum_{k=1}^{n} \varepsilon$이다. 모든 항이 같은 $\varepsilon \in \mu_m$인 열에 [[average-of-roots-of-unity|1 의 거듭제곱근의 평균]]의 (4)와 (2)를 쓰면 이 합은 $\iota(n)\,\varepsilon$이고 그 절댓값은 $n$이다. $n \ge 1$이므로 $|\chi_V(g)| \ne 0$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $\chi_V(g) \ne 0$이다.

**(2)의 (ii).** $x \in G$라 하자. $\rho(x)$는 선형사상이므로 모든 $v \in V$에서
$$
\begin{aligned}
&(\rho(x) \circ \rho(g))v \\
&= \rho(x)(\varepsilon v) = \varepsilon\,\rho(x)v \\
&= (\rho(g) \circ \rho(x))v
\end{aligned}
$$
이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 정의). 따라서 $\rho(g) \circ \rho(x) = \rho(x) \circ \rho(g)$이다. [[representation-of-a-group|군의 표현]]의 (1)에 의해
$$
\begin{aligned}
&\rho(gxg^{-1}x^{-1}) \\
&= \rho(g) \circ \rho(x) \\
&\qquad \circ \rho(g)^{-1} \circ \rho(x)^{-1} \\
&= \rho(x) \circ \rho(g) \\
&\qquad \circ \rho(g)^{-1} \circ \rho(x)^{-1} \\
&= i_V
\end{aligned}
$$
이다. $\rho$는 군 $G$에서 군 $GL(V)$로의 준동형이고 $GL(V)$의 항등원은 $i_V$이므로, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 핵의 정의에 의해 $gxg^{-1}x^{-1} \in \operatorname{Ker} \rho$이다.

**(2)의 (iii).** $h \in C$이면 [[conjugacy-class|켤레류]]의 정의에 의해 $h = xgx^{-1}$인 $x \in G$가 있다. 군의 표현의 (1)과 (ii)의 계산에 의해
$$
\begin{aligned}
\rho(h) &= \rho(x) \circ \rho(g) \circ \rho(x)^{-1} \\
&= \rho(g) \circ \rho(x) \circ \rho(x)^{-1} \\
&= \rho(g) = \varepsilon\, i_V
\end{aligned}
$$
이다.

**(1).** $\gcd(|C|, n) = 1$이라 하자. $\alpha = \iota(n)^{-1}\chi_V(g)$로 둔다.

*$\alpha$는 대수적 정수이다.* $n \ge 1$이므로 $|C|$와 $n$은 둘 다 $0$은 아니고, [[bezout-identity|베주 항등식]]에 의해 $a|C| + bn = 1$인 정수 $a$, $b$가 있다. $\iota$는 환 준동형이므로 $\iota(a)\,\iota(|C|) + \iota(b)\,\iota(n) = \iota(1) = 1$이고,
$$
\begin{aligned}
\alpha &= \iota(a)\bigl(\iota(|C|)\,\alpha\bigr) \\
&\quad + \iota(b)\bigl(\iota(n)\,\alpha\bigr)
\end{aligned}
$$
이다. $\iota(n)\,\alpha = \chi_V(g)$이다. $g \in C$이므로 [[central-character-is-integral|류합의 스칼라는 대수적 정수]]의 (2)의 (i)에 의해 $\iota(n)\,\lambda_C = \iota(|C|)\,\chi_V(g)$이고, 따라서
$$
\begin{aligned}
&\iota(|C|)\,\alpha \\
&= \iota(n)^{-1}\bigl(\iota(|C|)\,\chi_V(g)\bigr) \\
&= \iota(n)^{-1}\iota(n)\,\lambda_C \\
&= \lambda_C
\end{aligned}
$$
이다. 그러므로 $\alpha = \iota(a)\,\lambda_C + \iota(b)\,\chi_V(g)$이다. 류합의 스칼라의 (4)에 의해 $\lambda_C$는 대수적 정수이고, [[character-values-are-algebraic-integers|지표의 값은 대수적 정수]]의 (1)에 의해 $\chi_V(g)$는 대수적 정수이며, 대수적 정수의 (5)의 (i)에 의해 $\iota(a)$, $\iota(b)$는 대수적 정수이다. [[algebraic-integers-form-a-ring|대수적 정수는 환을 이룬다]]의 (1)에 의해 $\alpha$는 대수적 정수이다.

*대각 기저.* [[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (4)에 의해 $V$의 기저 $b_1, \dots, b_n$과 $\mu_m$의 원소 $\lambda_1, \dots, \lambda_n$으로서 모든 $k$에서 $\rho(g)b_k = \lambda_k b_k$이고 $\operatorname{tr} \rho(g) = \sum_{k=1}^{n} \lambda_k$인 것이 있다. 지표의 정의에 의해 $\chi_V(g) = \sum_{k=1}^{n} \lambda_k$이고, 따라서 $\alpha = \iota(n)^{-1}\sum_{k=1}^{n} \lambda_k$이다.

*결론.* [[averages-of-roots-of-unity-that-are-algebraic-integers|대수적 정수인 1 의 거듭제곱근의 평균]]의 (1)을 $\varepsilon_k = \lambda_k$에 쓰면, $\alpha$가 대수적 정수이므로 $\sum_{k=1}^{n} \lambda_k = 0$이거나 $\lambda_1 = \cdots = \lambda_n$이다. 앞의 경우 $\chi_V(g) = 0$이다. 뒤의 경우 $\varepsilon = \lambda_1 \in \mu_m$으로 두자. $v \in V$이면 [[basis-over-a-field|체 위의 기저와 좌표]]의 (1)에 의해 $v = \sum_{k=1}^{n} c_k b_k$인 스칼라 $c_1, \dots, c_n$이 있고, 체 위의 선형사상과 핵의 (1)에 의해
$$
\begin{aligned}
\rho(g)v &= \sum_{k=1}^{n} c_k \lambda_k b_k \\
&= \sum_{k=1}^{n} c_k \varepsilon b_k \\
&= \varepsilon \sum_{k=1}^{n} c_k b_k = \varepsilon v
\end{aligned}
$$
이다([[vector-space-over-a-field|체 위의 벡터공간]]의 공리로 스칼라를 앞으로 모은다). 따라서 $\rho(g) = \varepsilon\, i_V$이다.

두 경우가 함께 일어나지 않는다는 것은 (2)의 (i)이다. $\rho(g) = \varepsilon\, i_V$($\varepsilon \in \mu_m$)이면 $\chi_V(g) \ne 0$이다.
:::

## 예시와 반례

:::example[중심의 원소]
$g$가 $G$의 중심 $Z(G)$의 원소이면 $C = \{g\}$이므로 $|C| = 1$이고, 모든 $n$에서 $\gcd(1, n) = 1$입니다. 이 정리에 의해 모든 기약 표현에서 $\chi_V(g) = 0$이거나 $\rho(g)$가 스칼라배입니다. 실제로는 늘 뒤의 경우입니다. [[schur-lemma-consequences|슈어 보조정리의 따름]]의 (6)에 의해 $\rho(g) = \lambda\, i_V$인 $\lambda \in \mu_{\operatorname{ord}(g)}$가 있고, 그러면 (2)의 (i)에 의해 $\chi_V(g) \ne 0$입니다.
:::

:::example[$S_3$의 호환과 $2$차원 기약 표현]
[[character-table-of-s3|S₃의 지표표]]의 (1)에 의해 $S_3$에서 호환 $g = (1\ 2)$의 켤레류는 호환 셋으로 이루어지므로 $|C| = 3$입니다. 같은 항목의 (2)의 지표 $\chi$를 지표로 갖는 기약 표현에서 $n = 2$이고 $\gcd(3, 2) = 1$입니다. 지표표에 의해 $\chi(g) = 0$이므로 (1)의 앞의 경우이고, 두 경우는 함께 일어나지 않으므로 $\rho(g)$는 스칼라배가 아닙니다.
:::

:::counterexample[서로소가 아니면 두 경우가 모두 실패할 수 있다]
[[character-table-of-s3|S₃의 지표표]]의 (1)에 의해 $S_3$에서 $3$-순환치환 $g = (1\ 2\ 3)$의 켤레류는 $\{(1\ 2\ 3), (1\ 3\ 2)\}$이므로 $|C| = 2$이고, $2$차원 기약 표현에서 $n = 2$라서 $\gcd(2, 2) = 2$입니다. 지표표에 의해 이 표현에서 $\chi_V(g) = -1 \ne 0$입니다. $\rho(g)$가 스칼라배라면 (2)의 (i)에 의해 $|\chi_V(g)| = 2$여야 하는데 $|-1| = 1$이므로 $\rho(g)$는 스칼라배가 아닙니다. 서로소라는 가정을 빼면 (1)의 결론은 성립하지 않습니다.
:::

## 확인 질문

:::check[$\gcd(|C|, n) = 1$이고 $\chi_V(g) \ne 0$이면 $\rho(g)$에 대해 무엇을 알 수 있는가?]
(1)에 의해 $\rho(g) = \varepsilon\, i_V$인 $\varepsilon \in \mu_m$이 있습니다. 그러면 (2)의 (i)에 의해 $|\chi_V(g)| = n$이고, (2)의 (iii)에 의해 $g$의 켤레류의 모든 원소가 같은 스칼라배로 작용합니다.
:::

:::check[$1$차원 기약 표현에서 (1)은 무엇을 말하는가?]
$n = 1$이면 모든 $|C|$와 서로소이므로 가정은 늘 성립합니다. $1$차원 표현에서 $\rho(g)$는 늘 스칼라배이고([[representation-examples|표현의 예]]의 (2)의 (ii)), [[character-of-a-representation|표현의 지표]]의 (5)의 (iii)에 의해 그 스칼라는 $\mathbb{C}^{\times}$의 원소인 $\chi_V(g)$ 자신이므로 $0$이 아닙니다. 그래서 늘 뒤의 경우이고, (1)은 새로운 것을 말하지 않습니다.
:::
