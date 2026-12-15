---
title: 역원에서의 지표
title_en: Character at the Inverse
aliases: [지표의 켤레, 역원의 지표, 지표의 값은 1 의 거듭제곱근의 합, 지표의 크기, character at the inverse, complex conjugate of a character, character values are sums of roots of unity]
kind: theorem
field: group-theory
msc: ["20C15"]
level: undergrad
summary: 유한군의 표현의 지표는 역원에서 켤레복소수 값을 갖는다. 원소 g 에서의 지표의 값은 1 의 ord(g)제곱근 dim V 개의 합이므로 절댓값이 차원 이하이고, g 와 g⁻¹ 이 켤레이면 실수이며 g² = e 이면 정수이다. 그래서 지표와의 내적은 켤레 대신 역원에서의 값으로 쓸 수 있다.
requires: [group, complex-field, complex-inner-product-space, complex-conjugate, modulus-of-complex-number, complex-finite-sum, linearity-and-order-of-finite-sums, roots-of-unity, order-of-an-element, field, matrix-over-a-ring, trace-over-a-field, trace-of-linear-map-over-a-field, matrix-in-bases-over-a-field, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, conjugacy-class, representation-of-a-group, representation-examples, irreducible-representations-of-abelian-groups, character-of-a-representation, class-function]
proof: full
sources:
  - ref: singh-representation-theory-of-finite-groups
    loc: "9장 Character Theory, Exercise 9.1 (2) (p.43), Proposition 9.6 (2)(4)와 그 증명 (p.43–44); 11장 Main Theorem of Character Theory, Exercise 11.21 (p.52), Exercise 11.25 의 힌트 (p.53); 8장 Matrix Elements, Theorem 8.1 앞의 쌍선형 형식 (p.41)"
    checked: original
    note: "출처 Proposition 9.6 (2)(p.44)는 χ(t⁻¹) = conj χ(t) 를 진술하고, 증명은 Corollary 5.4 로 ρ(t) 를 대각화해 대각성분이 1 의 d제곱근(d 는 t 의 위수)이고 그 역수가 켤레라는 것을 쓴다. 증명은 위삼각화로도 된다고 덧붙인다. (1)과 (2)가 이것이고, 대각 기저는 이 사이트의 아벨군의 기약 표현 항목의 (4)를 썼다. 같은 명제의 (4)는 8장 첫 문단(p.41)의 (f₁, f₂) = (1/|G|) Σ f₁(t) f₂(t⁻¹) 에 대하여 (f, χ) = ⟨f, χ⟩ 라 진술한다. (3)이 이것을 이 사이트의 내적 ⟨·,·⟩_G 의 식으로 적은 것이다. 9장 Exercise 9.1 (2)(p.43)는 f₁ 과 f₂ 의 값이 단위원 S¹ 에 있으면 ⟨f₁, f₂⟩ = (f₁, f₂ ∘ ι)(ι 는 g 를 g⁻¹ 로 보내는 함수)임을 보이게 한다. (3)은 f₂ 가 지표일 때의 같은 식이다. Exercise 11.21(p.52)은 g 가 g⁻¹ 과 켤레인 원소를 real 이라 부르고, 그 힌트는 χ(t⁻¹) = conj χ(t) 를 쓴다. (4)의 (i)은 그런 원소에서 지표가 실수라는 것이다. Exercise 11.25 의 힌트(p.53)는 ρ(g) 를 1 의 거듭제곱근을 대각성분으로 갖는 대각행렬로 보아 |χ(g)| ≤ n 이라 적는다. (2)의 (ii)가 이것이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "3.4절 Duals and tensor products of representations, 첫머리 (p.36); 3.5절 Theorem 3.8 의 증명 (p.37)"
    checked: original
    note: "출처 3.4절 첫머리(p.36)는 χ_V(g) 가 g 의 고윳값 λ_i 의 합이고, ρ(g)^{|G|} = Id 이므로 고윳값이 1 의 거듭제곱근이라 적은 뒤 χ_{V*}(g) = χ_V(g⁻¹) = Σ λ_i⁻¹ = Σ conj λ_i 를 계산한다. (1)과 (2)가 쌍대 표현 없이 이 계산을 진술한 것이다. 같은 곳은 이어서 V 가 V* 와 동형인 것은 정확히 모든 g 에서 χ_V(g) 가 실수일 때라고 적는다. (4)의 (i)는 그 가운데 g⁻¹ 이 g 와 켤레인 원소에서의 값만 다룬다. Theorem 3.8 의 증명(p.37) 첫 줄은 (χ_V, χ_W) 를 (1/|G|) Σ χ_V(g) χ_{W*}(g) 로 바꿔 쓴다. (3)의 둘째 식이 이 단계를 쌍대 표현 없이 χ_W(g⁻¹) 로 적은 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. S₃ 지표의 내적 재계산, 경계 경우(X = ∅, 부호 표현) 확인."
added: 2026-12-15
---

:::statement
$G$는 유한군이고 $e$가 그 항등원이며, $(V, \rho)$와 $(W, \rho')$은 $G$의 표현이고 $n = \dim_{\mathbb{C}} V$이다. 표현은 [[representation-of-a-group|군의 표현]], 지표 $\chi_V$는 [[character-of-a-representation|표현의 지표]], 내적 $\langle \cdot, \cdot \rangle_G$는 [[class-function|류함수와 그 내적]]의 것이다. 켤레류 $\operatorname{cl}(a)$는 [[conjugacy-class|켤레류]], 원소의 위수 $\operatorname{ord}$는 [[order-of-an-element|원소의 위수]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]], $\mu_m$은 [[roots-of-unity|1 의 거듭제곱근]]의 것이고, 열의 합 $\sum_{k=1}^{n}$은 $\mathbb{C}$에서의 합이다. 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따르며, 부등식은 실수 사이에만 쓴다.

다음이 성립한다.

1. (역원에서의 값) 모든 $g \in G$에서 $\chi_V(g^{-1}) = \overline{\chi_V(g)}$이다.
2. ($1$ 의 거듭제곱근의 합) $g \in G$이고 $m = \operatorname{ord}(g)$라 하자.
   - (i) $n \ge 1$이면 $\mu_m$의 원소 $\lambda_1, \dots, \lambda_n$(같은 것이 거듭 나와도 된다)으로서
     $$
     \begin{aligned}
     \chi_V(g) &= \sum_{k=1}^{n} \lambda_k, \\
     \chi_V(g^{-1}) &= \sum_{k=1}^{n} \overline{\lambda_k}
     \end{aligned}
     $$
     인 것이 있다. $n = 0$이면 $\chi_V(g) = 0$이다.
   - (ii) $|\chi_V(g)| \le n$이다.
3. (지표와의 내적) 모든 $f \in \mathbb{C}^G$에서
   $$
   \begin{aligned}
   &\langle f, \chi_V \rangle_G \\
   &\quad = \frac{1}{|G|} \sum_{g \in G} f(g)\,\chi_V(g^{-1})
   \end{aligned}
   $$
   이다. 특히
   $$
   \begin{aligned}
   &\langle \chi_V, \chi_W \rangle_G \\
   &\quad = \frac{1}{|G|} \sum_{g \in G} \chi_V(g)\,\chi_W(g^{-1})
   \end{aligned}
   $$
   이다.
4. (실수 값과 정수 값)
   - (i) $g \in G$이고 $g^{-1} \in \operatorname{cl}(g)$이면 $\chi_V(g)$는 실수인 복소수이다.
   - (ii) $g \in G$이고 $g^2 = e$이면 $\chi_V(g) = \iota(q)$이고 $|q| \le n$인 정수 $q$가 있다.
:::

:::english
Let $G$ be a finite group with identity $e$, let $(V, \rho)$ and $(W, \rho')$ be representations of $G$, and let $n = \dim_{\mathbb{C}} V$. Representations, the character $\chi_V$, and the inner product $\langle \cdot, \cdot \rangle_G$ are those of the corresponding entries. Conjugacy classes $\operatorname{cl}(a)$, the order $\operatorname{ord}$ of an element, the conjugate $\overline{z}$, the modulus $|z|$, and $\mu_m$ are those of the corresponding entries, and the finite sum $\sum_{k=1}^{n}$ is taken in $\mathbb{C}$. Real numbers written in complex positions follow convention (3) of the entry on the field of complex numbers, and inequalities are written only between real numbers.

The following hold.

1. (Value at the inverse) $\chi_V(g^{-1}) = \overline{\chi_V(g)}$ for all $g \in G$.
2. (Sums of roots of unity) Let $g \in G$ and $m = \operatorname{ord}(g)$.
   - (i) If $n \ge 1$, there are elements $\lambda_1, \dots, \lambda_n$ of $\mu_m$ (repetitions allowed) such that
     $$
     \begin{aligned}
     \chi_V(g) &= \sum_{k=1}^{n} \lambda_k, \\
     \chi_V(g^{-1}) &= \sum_{k=1}^{n} \overline{\lambda_k}.
     \end{aligned}
     $$
     If $n = 0$, then $\chi_V(g) = 0$.
   - (ii) $|\chi_V(g)| \le n$.
3. (Inner product with a character) For all $f \in \mathbb{C}^G$,
   $$
   \begin{aligned}
   &\langle f, \chi_V \rangle_G \\
   &\quad = \frac{1}{|G|} \sum_{g \in G} f(g)\,\chi_V(g^{-1}).
   \end{aligned}
   $$
   In particular,
   $$
   \begin{aligned}
   &\langle \chi_V, \chi_W \rangle_G \\
   &\quad = \frac{1}{|G|} \sum_{g \in G} \chi_V(g)\,\chi_W(g^{-1}).
   \end{aligned}
   $$
4. (Real and integer values)
   - (i) If $g \in G$ and $g^{-1} \in \operatorname{cl}(g)$, then $\chi_V(g)$ is a real complex number.
   - (ii) If $g \in G$ and $g^2 = e$, then $\chi_V(g) = \iota(q)$ for some integer $q$ with $|q| \le n$.
:::

## 직관

$\rho(g)$를 $\operatorname{ord}(g)$번 거듭하면 항등사상이 됩니다. 그래서 $\rho(g)$를 대각행렬로 만드는 기저에서 대각성분은 모두 $1$ 의 거듭제곱근이고, 지표의 값은 그 대각성분의 합입니다. $\rho(g^{-1})$은 $\rho(g)$의 역이므로 같은 기저에서 대각성분이 역수가 되는데, 절댓값이 $1$인 복소수의 역수는 켤레입니다. 그래서 역원에서의 지표는 켤레복소수입니다((1)).

이 덕분에 지표와의 내적에서 켤레를 없앨 수 있습니다((3)). 켤레는 군의 구조와 관계가 없지만 역원은 군의 연산이므로, 뒤의 항목들에서 군의 원소에 대한 첨자 바꾸기를 쓸 수 있게 됩니다. 절댓값이 $1$인 수 $n$개의 합이므로 지표의 값은 차원보다 클 수 없습니다((2)).

## 증명

:::idea
[[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (4)가 $\rho(g)$와 $\rho(g^{-1})$을 함께 대각행렬로 만드는 기저를 줍니다. 대각합은 대각성분의 합이므로 (1)과 (2)는 켤레가 합을 지나간다는 것과 삼각부등식입니다. (3)은 (1)을 내적의 정의에 넣은 것이고, (4)는 (1)과 지표가 켤레 아래에서 변하지 않는다는 것을 합친 것입니다.
:::

:::hint
- 대각행렬의 대각합은 대각성분의 합입니다([[trace-over-a-field|체 위의 대각합]]의 (2)).
- $\mu_m$의 원소의 절댓값이 $1$이라는 것은 [[roots-of-unity|1 의 거듭제곱근]]의 (2)의 $\mu_m \subseteq \mathbb{T}$입니다.
:::

:::proof
**쓰는 사실.** $\mathbb{C}$에서의 열의 합 $\sum_{k=1}^{n} z_k$는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i), (iii)에 의해 [[complex-finite-sum|복소수의 유한 합]]의 $\sum_{k=1}^{n} z_k$와 같다. 그래서 복소수의 유한 합의 성질을 이 합에 쓸 수 있다.

**2의 증명.** (i) $n = 0$이면 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 정의에 의해 $\chi_V(g) = \operatorname{tr} \rho(g) = 0$이다. $n \ge 1$이면 [[irreducible-representations-of-abelian-groups|아벨군의 기약 표현]]의 (4)에 의해 $V$의 기저 $\mathcal{B}$와 $\lambda_1, \dots, \lambda_n \in \mu_m$으로서 $[\rho(g)]_{\mathcal{B}} = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$이고 $[\rho(g^{-1})]_{\mathcal{B}} = \operatorname{diag}(\overline{\lambda_1}, \dots, \overline{\lambda_n})$인 것이 있다. 대각합의 정의와 [[trace-over-a-field|체 위의 대각합]]의 (2)에 의해
$$
\begin{aligned}
\chi_V(g) &= \operatorname{tr} [\rho(g)]_{\mathcal{B}} = \sum_{k=1}^{n} \lambda_k, \\
\chi_V(g^{-1}) &= \operatorname{tr} [\rho(g^{-1})]_{\mathcal{B}} = \sum_{k=1}^{n} \overline{\lambda_k}
\end{aligned}
$$
이다.

(ii) $n = 0$이면 $|\chi_V(g)| = |0| = 0$이다. $n \ge 1$이면 (i)의 $\lambda_k$에 대하여, 1 의 거듭제곱근의 (2)에 의해 $\mu_m \subseteq \mathbb{T}$이므로 모든 $k$에서 $|\lambda_k| = 1$이다. 쓰는 사실과 복소수의 유한 합의 (7)에 의해 $|\chi_V(g)| \le \sum_{k=1}^{n} |\lambda_k|$이고, 오른쪽은 모든 항이 $1$인 실수의 유한 합이므로 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 순서]]의 (2)에 의해 $n \cdot 1 = n$이다.

**1의 증명.** $n = 0$이면 (2)의 (i)에 의해 두 쪽 모두 $0$이다($\overline{0} = 0$). $n \ge 1$이면 (2)의 (i)와 쓰는 사실, 복소수의 유한 합의 (5)에 의해
$$
\chi_V(g^{-1}) = \sum_{k=1}^{n} \overline{\lambda_k} = \overline{\sum_{k=1}^{n} \lambda_k} = \overline{\chi_V(g)}
$$
이다.

**3의 증명.** [[class-function|류함수와 그 내적]]의 정의와 (1)에 의해 모든 $g$에서 $f(g)\,\overline{\chi_V(g)} = f(g)\,\chi_V(g^{-1})$이므로 두 합의 항이 같다. 둘째 식은 $f = \chi_V$, 그리고 $V$ 자리에 $W$를 둔 것이다.

**4의 증명.** (i) $g^{-1} \in \operatorname{cl}(g)$이면 $g^{-1} = hgh^{-1}$인 $h \in G$가 있으므로([[conjugacy-class|켤레류]]의 정의) [[character-of-a-representation|표현의 지표]]의 (2)에 의해 $\chi_V(g^{-1}) = \chi_V(g)$이다. (1)과 합치면 $\overline{\chi_V(g)} = \chi_V(g)$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\chi_V(g)$는 실수인 복소수이다.

(ii) $G$가 유한군이므로 $m = \operatorname{ord}(g)$는 유한하고, $g^2 = e$이면 $m \mid 2$이므로 $m$은 $1$이나 $2$이다([[order-of-an-element|원소의 위수]]의 (6), (2)). $n = 0$이면 $q = 0$이다. $n \ge 1$이면 (2)의 (i)의 $\lambda_k$는 $\lambda_k^m = 1$이므로 ($m = 1$이면 $\lambda_k = 1$이어서) $\lambda_k^2 = 1$이고, 1 의 거듭제곱근의 (5)에 의해 $\lambda_k \in \mu_2 = \{1, -1\}$이다. $\lambda_k = \iota(s_k)$($s_k \in \{1, -1\}$)로 쓰면, 복소수의 유한 합의 (6)에 의해 $\chi_V(g) = \sum_{k=1}^{n} \iota(s_k) = \iota\bigl(\sum_{k=1}^{n} s_k\bigr)$이고, $q = \sum_{k=1}^{n} s_k$는 정수이다. $|q| = |\iota(q)| = |\chi_V(g)| \le n$은 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)와 (2)의 (ii)에 의한다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ₃의 1차원 표현에서 역원의 값]
$\mathbb{Z}_3$의 $1$차원 표현 $\rho([j]) = \omega_3^{j}\,i_{\mathbb{C}^1}$([[representation-examples|표현의 예]]의 (4)에서 $n = 3$, $k = 1$)의 지표는 $[1]$에서 $\omega_3$이고 $[1]^{-1} = [2]$에서 $\omega_3^2$입니다. $\omega_3^3 = 1$이므로 $\omega_3^2 = \omega_3^{-1}$이고, $|\omega_3| = 1$이므로 $\omega_3 \overline{\omega_3} = 1$([[modulus-of-complex-number|복소수의 절댓값]]의 (2))이어서 $\omega_3^{-1} = \overline{\omega_3}$입니다. 그래서 (1)과 맞습니다. $\omega_3$는 실수가 아니므로, $[1]$과 $[2]$가 켤레가 아니라는 것(아벨군이라 켤레류가 원소 하나씩이다)과 (4)의 (i)가 어긋나지 않습니다.
:::

:::example[S₃의 2차원 표현에서 값의 분해]
[[character-of-a-representation|표현의 지표]]의 예 'S₃의 세 표현의 지표'의 $2$차원 표현에서 $\chi((1\ 2\ 3)) = -1$입니다. (2)에 의해 이 값은 $\mu_3$의 원소 두 개의 합이어야 하고, 실제로 [[roots-of-unity|1 의 거듭제곱근]]의 (6)의 $1 + \omega_3 + \omega_3^2 = 0$에서 $\omega_3 + \omega_3^2 = -1$입니다. 호환 $(1\ 2)$는 $(1\ 2)^2 = e$이므로 (4)의 (ii)에 의해 지표가 정수이고, 그 값 $0$은 $1 + (-1)$입니다. 두 $3$-순환치환 $(1\ 2\ 3)$, $(1\ 3\ 2)$는 서로 역원이면서 켤레이므로 (4)의 (i)에 의해 그 값 $-1$은 실수입니다.
:::

:::counterexample[역원에서의 값이 켤레가 아닌 함수]
(1)은 지표에 대한 것이고, 류함수라고 해서 성립하지는 않습니다. $\mathbb{Z}_3$ 위의 함수 $f$를 $f([0]) = 0$, $f([1]) = 1$, $f([2]) = 2$로 두면, 아벨군이므로 $f$는 류함수이지만 $f([1]^{-1}) = f([2]) = 2$이고 $\overline{f([1])} = 1$입니다. 이 $f$는 어떤 표현의 지표도 아닙니다. (2)의 (ii)에 의해 지표는 $|\chi(g)| \le \chi(e)$를 만족해야 하는데 $|f([1])| = 1 > 0 = f([0])$입니다.
:::

## 확인 질문

:::check[$|\chi_V(g)| = \dim_{\mathbb{C}} V$인 $g$의 예를 하나 들라.]
$g = e$이면 $\chi_V(e) = \dim_{\mathbb{C}} V$이므로([[character-of-a-representation|표현의 지표]]의 (1)) 등호가 성립합니다. $1$차원 표현에서는 모든 $g$에서 $|\chi_V(g)| = |\lambda(g)| = 1$이므로 역시 등호입니다.
:::

:::check[(3)의 둘째 식에서 $V$와 $W$를 바꾸면 무엇이 되는가?]
$\langle \chi_W, \chi_V \rangle_G = \frac{1}{|G|} \sum_{g \in G} \chi_W(g)\,\chi_V(g^{-1})$입니다. [[sums-over-a-finite-group|유한군 위의 합]]의 (2)로 첨자 $g$를 $g^{-1}$로 바꾸면 이것은 $\frac{1}{|G|} \sum_{g \in G} \chi_W(g^{-1})\,\chi_V(g)$이고, 곧 $\langle \chi_V, \chi_W \rangle_G$와 같습니다. 그래서 두 지표의 내적은 순서를 바꾸어도 같고, [[class-function|류함수와 그 내적]]의 (4)의 내적의 켤레대칭([[complex-inner-product-space|복소 내적공간]]의 조건 (i))과 합치면 자기 켤레와 같으므로 실수인 복소수입니다.
:::
