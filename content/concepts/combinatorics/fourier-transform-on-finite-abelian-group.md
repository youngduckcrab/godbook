---
title: 유한 아벨군 위의 푸리에 변환
title_en: Fourier Transform on a Finite Abelian Group
aliases: [유한 아벨군의 푸리에 변환, 이산 푸리에 변환, 푸리에 역변환 공식, Fourier transform on a finite abelian group, discrete Fourier transform, Fourier inversion formula]
kind: definition
field: combinatorics
msc: ["43A25", "11B30", "20K01"]
level: undergrad
summary: 유한 아벨군 G 위의 복소함수 f 에, G 의 지표마다 f 와 지표의 켤레를 곱해 더한 값을 주는 함수를 f 의 푸리에 변환이라 한다. 역변환 공식, 평행이동과 켤레와의 관계, 크기의 어림을 증명하고, 법 N 의 정수와 ℤ_p 위의 n 차원 공간에서 지표를 모두 적어 구체적인 식을 얻는다.
requires: [group, number-groups, power-in-a-group, group-homomorphism, homomorphism-kernel-and-image, left-coset, counting-by-fibres, dual-group-of-finite-abelian-group, dual-group-examples, detecting-elements-with-characters, linear-characters, function-space-on-a-finite-set, injective-surjective-bijective, sum-over-a-finite-set-in-an-abelian-group, sums-over-a-finite-group, sum-over-a-finite-set, finite-sum-of-reals, complex-finite-sum, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, roots-of-unity, indicator-function, integers-modulo-n, field, finite-integral-domain-is-a-field, vector-space-over-a-field, number-of-elements-of-finite-vector-space, prime-number, subset-of-finite-set]
sources:
  - ref: green-finite-field-models
    loc: "2. Notation and Basic Definitions, Lemma 2.1, p. 3"
    checked: original
    note: "출처는 군이 원소가 p 개인 체 위의 n 차원 벡터공간인 경우만 다루고, 지표 전체를 (7)의 꼴로 적은 뒤 푸리에 변환을 정한다. 출처의 변환은 f(x) 에 지표의 값을 켤레 없이 곱해 더한 것이어서, 이 항목의 변환을 켤레 지표에서 읽은 것과 같다. 앞에 원소의 개수의 역수를 곱하지 않는 것은 같다. Lemma 2.1 의 (1), (3)이 이 항목의 (3), (2)에 해당한다."
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, Notation and Tools, p. 3"
    checked: original
    note: "일반 유한 아벨군에서 푸리에 변환을 정하고 역변환 공식을 적는다. 출처의 변환은 합 대신 평균이어서 이 항목의 값을 |G| 로 나눈 것이고, 그래서 역변환 공식에는 |G| 의 역수가 붙지 않는다. 출처의 정의에는 지표의 켤레가 없고 역변환 공식에 켤레가 있다."
  - ref: zhang-roth-type-theorems
    loc: "2. Basic Notation and Definitions, 2.2. Analytic Side, pp. 2–3"
    checked: original
    note: "유한 아벨군의 쌍대군 위에 평균으로 푸리에 변환을 정하고 역변환 공식을 적는다. 정의에 지표의 켤레를 곱하는 것은 같고, 정규화가 이 항목과 |G| 배만큼 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 [[number-groups|수로 이루어진 군]]의 덧셈 표기로 쓰는 유한 [[group|아벨군]]이라 하자. 지표군 $\widehat{G}$와 상수함수 $u_G$는 [[dual-group-of-finite-abelian-group|유한 아벨군의 지표군]], $\mathbb{C}^G$와 그 연산, 한 점의 함수 $e_a$는 [[function-space-on-a-finite-set|유한집합 위의 함수 공간]], 켤레 $\overline{z}$와 절댓값 $|z|$는 [[complex-conjugate|켤레복소수]]와 [[modulus-of-complex-number|복소수의 절댓값]], 지시함수 $\chi_A$는 [[indicator-function|지시함수]], 유한집합 위의 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다.

**읽는 약속.** 지표군과 그 성질을 적은 항목들은 $G$를 곱으로 쓴다. 여기서는 그 진술의 $e$, $gh$, $g^{-1}$, $gh^{-1}$, $g^k$를 $0$, $g + h$, $-g$, $g - h$, $k \cdot g$([[power-in-a-group|군의 거듭제곱]]의 (4)의 배수)로 읽는다. 군 $\widehat{G}$의 연산은 그대로 점마다 곱이고, $\overline{\lambda} = \lambda^{-1}$이다. 실숫값 함수는 [[complex-field|복소수체]]의 (3)의 약속으로 $\mathbb{C}^G$의 원소로 읽는다. 특히 $A \subseteq G$이면 $\chi_A \in \mathbb{C}^G$이다. $\frac{1}{|G|}$은 $|G|$의 역수이다.

**정의.** $f \in \mathbb{C}^G$일 때 $\lambda \in \widehat{G}$에서의 값이
$$
\widehat{f}(\lambda) = \sum_{x \in G} f(x)\,\overline{\lambda(x)}
$$
인 함수 $\widehat{f} : \widehat{G} \to \mathbb{C}$를 $f$의 **푸리에 변환**(Fourier transform)이라 하고, 값 $\widehat{f}(\lambda)$를 $\lambda$에서의 **푸리에 계수**(Fourier coefficient)라 한다. 앞에 $\frac{1}{|G|}$을 곱하지 않는다. 따라서 [[detecting-elements-with-characters|지표로 원소를 골라내기]]의 (3)의 $c_\lambda$는 $\frac{1}{|G|}\widehat{f}(\lambda)$이다. $\widehat{G}$의 모자는 군에, $\widehat{f}$의 모자는 함수에 씌운 것이다.

다음이 성립한다. 아래에서 $f, g \in \mathbb{C}^G$이고 $\lambda, \rho \in \widehat{G}$이며 $A \subseteq G$이다.

1. (선형성과 전단사) $\alpha, \beta \in \mathbb{C}$이면 $\widehat{\alpha f + \beta g} = \alpha\widehat{f} + \beta\widehat{g}$이다. $f$를 $\widehat{f}$로 보내는 함수 $\mathbb{C}^G \to \mathbb{C}^{\widehat{G}}$는 전단사이다. 특히 $\widehat{f} = \widehat{g}$이면 $f = g$이다.
2. (역변환) 모든 $x \in G$에서
   $$
   f(x) = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\lambda(x)
   $$
   이다.
3. (자명한 지표에서의 값) $\widehat{f}(u_G) = \sum_{x \in G} f(x)$이다. 또 $\widehat{\chi_A}(\lambda) = \sum_{a \in A} \overline{\lambda(a)}$이고, 특히 $\widehat{\chi_A}(u_G) = |A|$이다.
4. (옮기기와 켤레) $a \in G$라 하자. $x \in G$에서의 값으로 정한 다음 네 함수 $g$에 대하여, 모든 $\lambda \in \widehat{G}$에서 다음이 성립한다.
   - (i) $g(x) = f(x - a)$이면 $\widehat{g}(\lambda) = \overline{\lambda(a)}\,\widehat{f}(\lambda)$이다. 따라서 $|\widehat{g}(\lambda)| = |\widehat{f}(\lambda)|$이다.
   - (ii) $g(x) = \rho(x)f(x)$이면 $\widehat{g}(\lambda) = \widehat{f}(\overline{\rho}\lambda)$이다.
   - (iii) $g(x) = f(-x)$이면 $\widehat{g}(\lambda) = \widehat{f}(\overline{\lambda})$이다.
   - (iv) $g(x) = \overline{f(x)}$이면 $\widehat{g}(\lambda) = \overline{\widehat{f}(\overline{\lambda})}$이다. 따라서 $f$가 실숫값이면 $\widehat{f}(\overline{\lambda}) = \overline{\widehat{f}(\lambda)}$이고 $|\widehat{f}(\overline{\lambda})| = |\widehat{f}(\lambda)|$이다.
5. (크기의 어림)
   $$
   \begin{aligned}
   |\widehat{f}(\lambda)| &\le \sum_{x \in G} |f(x)|, \\
   |f(x)| &\le \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{f}(\lambda)|
   \end{aligned}
   $$
   가 모든 $\lambda \in \widehat{G}$와 모든 $x \in G$에서 성립한다. 특히 $|\widehat{\chi_A}(\lambda)| \le |A|$이다.
6. (법 $N$의 정수) $N$이 자연수이고 $G = \mathbb{Z}_N$이라 하자. 정수 $r$에 대한 $\lambda_r$는 [[dual-group-examples|지표군의 예]]의 (1)의 것, 곧 모든 정수 $k$에서 $\lambda_r([k]) = \omega_N^{rk}$인 지표이고, $\omega_N = \exp(2\pi i/N)$이다. 그러면
   $$
   \begin{aligned}
   \widehat{f}(\lambda_r) &= \sum_{k=0}^{N-1} f([k])\,\omega_N^{-rk}, \\
   f([k]) &= \frac{1}{N} \sum_{r=0}^{N-1} \widehat{f}(\lambda_r)\,\omega_N^{rk}
   \end{aligned}
   $$
   가 모든 정수 $r$와 모든 정수 $k$에서 성립한다. 정수 $r$, $s$가 $N \mid r - s$이면 $\widehat{f}(\lambda_r) = \widehat{f}(\lambda_s)$이다.
7. ($\mathbb{Z}_p$ 위의 $n$차원 공간) $p$가 [[prime-number|소수]]이고 $n$이 자연수이며, $G$가 체 $\mathbb{Z}_p$ 위의 [[vector-space-over-a-field|벡터공간]] $(\mathbb{Z}_p)^n$의 덧셈군이라 하자. $r, x \in G$에 대하여 $r \cdot x = r_1x_1 + \cdots + r_nx_n \in \mathbb{Z}_p$로 쓰고, $x$에서의 값이 $\psi_r(x) = \lambda_1(r \cdot x)$인 함수를 $\psi_r : G \to \mathbb{C}$로 쓰자. $\lambda_1$은 $\mathbb{Z}_p$ 위의 (6)의 지표이다. 곧 $r \cdot x = [k]$이면 $\psi_r(x) = \omega_p^k$이다.
   - (i) $\widehat{G} = \{\psi_r : r \in G\}$이고 이 $p^n$개는 서로 다르다. $r, s \in G$이면 $\psi_r\psi_s = \psi_{r+s}$이고 $\overline{\psi_r} = \psi_{-r}$이며 $\psi_0 = u_G$이다. 따라서
     $$
     f(x) = \frac{1}{p^n} \sum_{r \in G} \widehat{f}(\psi_r)\,\psi_r(x)
     $$
     이다.
   - (ii) $r \in G$이고 $r \ne 0$이면, 모든 $c \in \mathbb{Z}_p$에서 $\{x \in G : r \cdot x = c\}$는 원소를 $p^{n-1}$개 갖는다. $\psi_r$는 이 $p$개의 집합 위에서 각각 상수이고, 그 $p$개의 값은 서로 다르다.
:::

:::english
Let $G$ be a finite abelian group written additively as in the entry on groups of numbers. The character group $\widehat{G}$ and the constant function $u_G$ are as in the entry on the character group of a finite abelian group, $\mathbb{C}^G$ with its operations and the one-point functions $e_a$ are as in the entry on function spaces on a finite set, the conjugate $\overline{z}$ and the absolute value $|z|$ are as in the entries on complex conjugates and absolute values, the indicator function $\chi_A$ is as in the entry on indicator functions, and sums over finite sets are as in the entry on sums over a finite set with values in an abelian group.

**Reading convention.** The entries stating the properties of the character group write $G$ multiplicatively. Here the symbols $e$, $gh$, $g^{-1}$, $gh^{-1}$, $g^k$ of those statements are read as $0$, $g + h$, $-g$, $g - h$, $k \cdot g$ (the multiple in (4) of the entry on powers in a group). The operation of the group $\widehat{G}$ is still the pointwise product, and $\overline{\lambda} = \lambda^{-1}$. A real-valued function is read as an element of $\mathbb{C}^G$ by the convention in (3) of the entry on the field of complex numbers. In particular $\chi_A \in \mathbb{C}^G$ if $A \subseteq G$. $\frac{1}{|G|}$ is the reciprocal of $|G|$.

**Definition.** For $f \in \mathbb{C}^G$, the function $\widehat{f} : \widehat{G} \to \mathbb{C}$ whose value at $\lambda \in \widehat{G}$ is
$$
\widehat{f}(\lambda) = \sum_{x \in G} f(x)\,\overline{\lambda(x)}
$$
is called the **Fourier transform** of $f$, and the value $\widehat{f}(\lambda)$ is called the **Fourier coefficient** at $\lambda$. No factor $\frac{1}{|G|}$ is put in front. Hence $c_\lambda$ in (3) of the entry on detecting elements with characters equals $\frac{1}{|G|}\widehat{f}(\lambda)$. The hat of $\widehat{G}$ is put on a group, and the hat of $\widehat{f}$ on a function.

The following hold. Below, $f, g \in \mathbb{C}^G$, $\lambda, \rho \in \widehat{G}$ and $A \subseteq G$.

1. (Linearity and bijectivity) If $\alpha, \beta \in \mathbb{C}$, then $\widehat{\alpha f + \beta g} = \alpha\widehat{f} + \beta\widehat{g}$. The function $\mathbb{C}^G \to \mathbb{C}^{\widehat{G}}$ sending $f$ to $\widehat{f}$ is a bijection. In particular, if $\widehat{f} = \widehat{g}$, then $f = g$.
2. (Inversion) For all $x \in G$,
   $$
   f(x) = \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} \widehat{f}(\lambda)\,\lambda(x).
   $$
3. (Value at the trivial character) $\widehat{f}(u_G) = \sum_{x \in G} f(x)$. Moreover $\widehat{\chi_A}(\lambda) = \sum_{a \in A} \overline{\lambda(a)}$, and in particular $\widehat{\chi_A}(u_G) = |A|$.
4. (Translation and conjugation) Let $a \in G$. For the following four functions $g$, defined by their values at $x \in G$, the following hold for all $\lambda \in \widehat{G}$.
   - (i) If $g(x) = f(x - a)$, then $\widehat{g}(\lambda) = \overline{\lambda(a)}\,\widehat{f}(\lambda)$. Hence $|\widehat{g}(\lambda)| = |\widehat{f}(\lambda)|$.
   - (ii) If $g(x) = \rho(x)f(x)$, then $\widehat{g}(\lambda) = \widehat{f}(\overline{\rho}\lambda)$.
   - (iii) If $g(x) = f(-x)$, then $\widehat{g}(\lambda) = \widehat{f}(\overline{\lambda})$.
   - (iv) If $g(x) = \overline{f(x)}$, then $\widehat{g}(\lambda) = \overline{\widehat{f}(\overline{\lambda})}$. Hence if $f$ is real-valued, then $\widehat{f}(\overline{\lambda}) = \overline{\widehat{f}(\lambda)}$ and $|\widehat{f}(\overline{\lambda})| = |\widehat{f}(\lambda)|$.
5. (Size estimates)
   $$
   \begin{aligned}
   |\widehat{f}(\lambda)| &\le \sum_{x \in G} |f(x)|, \\
   |f(x)| &\le \frac{1}{|G|} \sum_{\lambda \in \widehat{G}} |\widehat{f}(\lambda)|
   \end{aligned}
   $$
   for all $\lambda \in \widehat{G}$ and all $x \in G$. In particular $|\widehat{\chi_A}(\lambda)| \le |A|$.
6. (Integers modulo $N$) Let $N$ be a natural number and $G = \mathbb{Z}_N$. For an integer $r$ let $\lambda_r$ be as in (1) of the entry on examples of character groups, that is, the character with $\lambda_r([k]) = \omega_N^{rk}$ for all integers $k$, where $\omega_N = \exp(2\pi i/N)$. Then
   $$
   \begin{aligned}
   \widehat{f}(\lambda_r) &= \sum_{k=0}^{N-1} f([k])\,\omega_N^{-rk}, \\
   f([k]) &= \frac{1}{N} \sum_{r=0}^{N-1} \widehat{f}(\lambda_r)\,\omega_N^{rk}
   \end{aligned}
   $$
   for all integers $r$ and all integers $k$. If the integers $r$, $s$ satisfy $N \mid r - s$, then $\widehat{f}(\lambda_r) = \widehat{f}(\lambda_s)$.
7. (The $n$-dimensional space over $\mathbb{Z}_p$) Let $p$ be a prime, $n$ a natural number, and $G$ the additive group of the vector space $(\mathbb{Z}_p)^n$ over the field $\mathbb{Z}_p$. For $r, x \in G$ write $r \cdot x = r_1x_1 + \cdots + r_nx_n \in \mathbb{Z}_p$, and let $\psi_r : G \to \mathbb{C}$ be the function with value $\psi_r(x) = \lambda_1(r \cdot x)$ at $x$. Here $\lambda_1$ is the character of $\mathbb{Z}_p$ in (6). That is, if $r \cdot x = [k]$, then $\psi_r(x) = \omega_p^k$.
   - (i) $\widehat{G} = \{\psi_r : r \in G\}$, and these $p^n$ characters are distinct. If $r, s \in G$, then $\psi_r\psi_s = \psi_{r+s}$, $\overline{\psi_r} = \psi_{-r}$, and $\psi_0 = u_G$. Hence
     $$
     f(x) = \frac{1}{p^n} \sum_{r \in G} \widehat{f}(\psi_r)\,\psi_r(x).
     $$
   - (ii) If $r \in G$ and $r \ne 0$, then for every $c \in \mathbb{Z}_p$ the set $\{x \in G : r \cdot x = c\}$ has $p^{n-1}$ elements. The character $\psi_r$ is constant on each of these $p$ sets, and its $p$ values on them are distinct.
:::

## 직관

지표는 군 위의 가장 단순한 파동입니다. $\mathbb{Z}_N$에서 $\lambda_r$는 한 걸음 갈 때마다 단위원 위를 $r/N$바퀴씩 도는 바늘입니다. 푸리에 계수 $\widehat{f}(\lambda)$는 $f$가 이 바늘과 얼마나 발을 맞추는지를 잽니다. $f(x)$가 큰 곳에서 바늘이 늘 비슷한 방향을 가리키면 합이 커지고, 방향이 고르게 흩어지면 서로 지워져 합이 작아집니다.

집합 $A$의 지시함수에 쓰면 이 뜻이 더 분명합니다. $\widehat{\chi_A}(\lambda)$는 $A$의 원소마다 길이가 $1$인 화살표를 하나씩 그려 모두 더한 것입니다. 자명한 지표에서는 화살표가 모두 같은 방향이라 $|A|$가 나오고, 다른 지표에서 절댓값이 $|A|$에 가까우면 $A$의 원소 대부분이 그 지표가 거의 같은 값을 갖는 곳에 모여 있다는 뜻입니다.

역변환 공식은 계수를 모두 알면 $f$를 되찾을 수 있다고 말합니다. 그래서 $A$의 원소에 대한 물음을 $|G|$개의 복소수에 대한 물음으로 바꾸어도 잃는 정보가 없습니다. 정규화는 책마다 다릅니다. 여기서는 정의에 $\frac{1}{|G|}$을 넣지 않았으므로 역변환에 그것이 나타나고, 집합의 계수는 $|A|$와 견줄 수 있는 크기가 됩니다.

## 성질의 증명

:::proof
합의 성질의 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $\lambda \in \widehat{G}$이면 지표군의 (3)에 의해 모든 $x, y \in G$에서 $\lambda(x + y) = \lambda(x)\lambda(y)$, $\lambda(0) = 1$, $|\lambda(x)| = 1$, $\lambda(-x) = \overline{\lambda(x)} = \overline{\lambda}(x)$이다.

**(1), (2)** 첫 등식은 합의 성질 (4)의 (i)과 (6)의 (i)에서 나온다. [[detecting-elements-with-characters|지표로 원소를 골라내기]]의 (3)의 앞부분에 $c_\lambda = \frac{1}{|G|}\widehat{f}(\lambda)$를 넣고 $\frac{1}{|G|}$을 합 밖으로 내면 (2)를 얻는다. (2)에 의해 $\widehat{f} = \widehat{g}$이면 $f = g$이므로 $f$를 $\widehat{f}$로 보내는 함수는 단사이다. $h : \widehat{G} \to \mathbb{C}$가 함수이면 $\mathbb{C}^G$에서 $f = \sum_{\lambda \in \widehat{G}} \frac{1}{|G|}h(\lambda)\,\lambda$로 둔다. 같은 항목의 (3)의 뒷부분에 의해 모든 $\lambda$에서 $\frac{1}{|G|}h(\lambda) = c_\lambda = \frac{1}{|G|}\widehat{f}(\lambda)$이므로 $h = \widehat{f}$이다. 따라서 이 함수는 전사이다.

**(3)** 모든 $x$에서 $u_G(x) = 1$이므로 첫 등식이 성립한다. $x \notin A$이면 $\chi_A(x) = 0$이고 $x \in A$이면 $\chi_A(x) = 1$이므로, 합의 성질 (7)의 (iii)에 의해 $\widehat{\chi_A}(\lambda) = \sum_{a \in A} \overline{\lambda(a)}$이다. $\lambda = u_G$이면 모든 항이 $1$이고 그 합은 $|A|$이다(합의 성질 (4)의 (iii)과 [[complex-finite-sum|복소수의 유한 합]]의 (10)).

**(4)** (i) $\lambda(x) = \lambda(x - a)\lambda(a)$이므로
$$
\begin{aligned}
\widehat{g}(\lambda) &= \sum_{x \in G} f(x - a)\,\overline{\lambda(x - a)}\;\overline{\lambda(a)} \\
&= \overline{\lambda(a)} \sum_{x \in G} f(x)\,\overline{\lambda(x)}
\end{aligned}
$$
이다. 마지막 등호는 [[sums-over-a-finite-group|유한군 위의 합의 바꿔 쓰기]]의 (1)이다. $|\overline{\lambda(a)}| = 1$이므로 절댓값이 같다. (ii) $\rho(x)\overline{\lambda(x)} = \overline{\overline{\rho(x)}\lambda(x)} = \overline{(\overline{\rho}\lambda)(x)}$이다. (iii) 같은 항목의 (2)에 의해 $x$를 $-x$로 바꾸어도 합이 같으므로 $\widehat{g}(\lambda) = \sum_{x \in G} f(x)\,\overline{\lambda(-x)}$이고, $\lambda(-x) = \overline{\lambda}(x)$이다. (iv) $\overline{f(x)}\,\overline{\lambda(x)} = \overline{f(x)\,\overline{\overline{\lambda}(x)}}$이고, 켤레는 덧셈군 $\mathbb{C}$의 준동형이므로([[complex-conjugate|켤레복소수]]의 (2)) 합의 성질 (5)의 (i)에 의해 $\widehat{g}(\lambda) = \overline{\widehat{f}(\overline{\lambda})}$이다. $f$가 실숫값이면 $g = f$이므로 $\widehat{f}(\lambda) = \overline{\widehat{f}(\overline{\lambda})}$이고, 양변의 켤레를 취하면 원하는 등식이다. 복소수와 그 켤레는 절댓값이 같다([[modulus-of-complex-number|복소수의 절댓값]]의 (2)).

**(5)** 복소수의 유한 합의 (7)과 합의 성질 (2)의 (ii), (iii)에 의해 합의 절댓값은 절댓값의 합 이하이다. $|f(x)\overline{\lambda(x)}| = |f(x)|$이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (3)) 첫 부등식을 얻고, (2)에 같은 방법을 쓰면 둘째 부등식을 얻는다. $\sum_{x \in G} |\chi_A(x)| = |A|$이다.

**(6)** [[integers-modulo-n|법 N의 정수]]의 (1)에 의해 $k$를 $[k]$로 보내는 함수는 $\{0, 1, \dots, N - 1\}$에서 $\mathbb{Z}_N$으로의 전단사이고, 지표군의 예의 (1)의 (i)에 의해 $r$를 $\lambda_r$로 보내는 함수는 같은 집합에서 $\widehat{G}$로의 전단사이다. 합의 성질 (3)으로 두 합을 옮긴다. $\overline{\lambda_r([k])} = \overline{\lambda_r}([k]) = \lambda_{-r}([k]) = \omega_N^{-rk}$이므로(같은 항목의 (1)의 (ii)) 정의와 (2)에서 두 식이 나온다. $N \mid r - s$이면 $\lambda_r = \lambda_s$이다.

**(7)** $\mathbb{Z}_p$는 체이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)). $r \cdot (x + y) = r \cdot x + r \cdot y$이고 $r \cdot 0 = [0]$이므로 $\psi_r(x + y) = \psi_r(x)\psi_r(y)$이고 $\psi_r(0) = 1$이다. [[linear-characters|1차원 지표]]의 (1)에 의해 $\psi_r \in \widehat{G}$이다. $(r + s) \cdot x = r \cdot x + s \cdot x$에서 $\psi_r\psi_s = \psi_{r+s}$이고, $\psi_0$의 값은 늘 $1$이다. 따라서 $\psi_r\psi_{-r} = u_G$이고 $\psi_{-r} = \psi_r^{-1} = \overline{\psi_r}$이다.

(ii)를 먼저 보인다. $r \ne 0$이면 $r_i \ne [0]$인 $i$가 있다. $\eta(x) = r \cdot x$인 함수 $\eta : G \to \mathbb{Z}_p$는 덧셈군의 준동형이고, $c \in \mathbb{Z}_p$이면 $i$번째 성분이 $r_i^{-1}c$이고 다른 성분이 $[0]$인 $x$에서 $\eta(x) = c$이다. $K = \operatorname{Ker}\eta$라 하자. $\eta(x_0) = c$이면 $\eta(x) = c$인 $x$ 전체는 $x - x_0 \in K$인 $x$ 전체, 곧 잉여류 $x_0 + K$이고([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (2)) 원소가 $|K|$개이다([[left-coset|왼쪽 잉여류]]의 (6)). [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $|G| = p\,|K|$이고, $|G| = p^n$이므로([[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)) $|K| = p^{n-1}$이다. $c = [k]$인 집합 위에서 $\psi_r$의 값은 $\omega_p^k$이고, $\omega_p^0, \omega_p^1, \dots, \omega_p^{p-1}$은 서로 다르다([[roots-of-unity|1 의 거듭제곱근]]의 (1), (2)).

(i)의 나머지를 보인다. $r \ne 0$이면 (ii)에 의해 $\psi_r$는 $1$이 아닌 값을 가지므로 $\psi_r \ne u_G$이다. $\psi_r = \psi_s$이면 $\psi_{r-s} = \psi_r\overline{\psi_s} = u_G$이므로 $r = s$이다. 따라서 $\psi_r$는 $p^n$개의 서로 다른 지표이고 $|\widehat{G}| = |G| = p^n$이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 이것이 $\widehat{G}$의 전부이다. 역변환 공식은 (2)를 전단사 $r \to \psi_r$로 옮긴 것이다.
:::

## 예시와 반례

:::example[법 4의 정수의 두 원소짜리 집합]
$G = \mathbb{Z}_4$, $A = \{[0], [1]\}$이라 합시다. $\omega_4 = i$이므로 $\widehat{\chi_A}(\lambda_r) = 1 + i^{-r}$이고, $r = 0, 1, 2, 3$에서 차례로 $2$, $1 - i$, $0$, $1 + i$입니다. 역변환 공식으로 $[2]$에서의 값을 되찾아 보면 $\frac{1}{4}\bigl(2 + (1 - i)(-1) + 0 + (1 + i)(-1)\bigr) = 0$이고, 실제로 $[2] \notin A$입니다. $A$가 실숫값 함수를 주므로 $\lambda_1$과 $\lambda_3 = \overline{\lambda_1}$에서의 두 값은 서로 켤레입니다.
:::

:::example[자명군과 영함수]
$G = \{0\}$이면 $\widehat{G} = \{u_G\}$이고 $\widehat{f}(u_G) = f(0)$입니다. 이때 역변환 공식은 $f(0) = \widehat{f}(u_G)$입니다. 어느 $G$에서나 $f = 0$이면 $\widehat{f} = 0$이고, (1)에 의해 그 역도 성립합니다. $A = \emptyset$이면 $\chi_A = 0$이므로 $\widehat{\chi_A} = 0$입니다.
:::

:::counterexample[계수의 절댓값이 모두 같은 두 함수]
(1)에서 $\widehat{f}$ 대신 $|\widehat{f}|$만 알면 $f$가 정해지지 않습니다. $\mathbb{Z}_4$에서 $f = \chi_{\{[0]\}}$과 $g = \chi_{\{[1]\}}$은 다른 함수이지만, $g(x) = f(x - [1])$이므로 (4)의 (i)에 의해 모든 지표에서 $|\widehat{f}(\lambda)| = |\widehat{g}(\lambda)| = 1$입니다.
:::

## 확인 질문

:::check[$\widehat{f}(\lambda)$의 정의에서 $\overline{\lambda(x)}$ 대신 $\lambda(x)$를 쓰면 (2)는 어떻게 바뀔까요?]
그렇게 정한 값은 $\widehat{f}(\overline{\lambda})$입니다. $\lambda$를 $\overline{\lambda}$로 바꾸는 것은 $\widehat{G}$의 전단사이므로, 역변환 공식은 $\lambda(x)$ 자리에 $\overline{\lambda(x)}$가 들어간 꼴로 바뀝니다. 켤레는 변환과 역변환 가운데 한쪽에만 있으면 됩니다.
:::

:::check[$(\mathbb{Z}_3)^2$에서 $r = ([1], [2])$이면 $\psi_r$의 값이 $1$인 원소는 몇 개일까요?]
$x_1 + [2]x_2 = [0]$, 곧 $x_1 = x_2$인 원소이므로 $([0], [0])$, $([1], [1])$, $([2], [2])$의 $3$개입니다. (7)의 (ii)의 $p^{n-1} = 3$과 맞습니다.
:::
