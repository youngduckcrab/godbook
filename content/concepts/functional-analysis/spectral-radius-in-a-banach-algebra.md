---
title: 바나흐 대수의 스펙트럼 반지름
title_en: The Spectral Radius in a Banach Algebra
aliases: [스펙트럼 반지름 공식, 겔판트의 공식, 겔판트–마주르 정리, 겔판트-마주르 정리, spectral radius formula, Gelfand–Mazur theorem]
kind: theorem
field: functional-analysis
msc: ["46H05", "47A10"]
level: grad
summary: 바나흐 대수의 원소의 스펙트럼은 공집합이 아니고, 그 절댓값의 최댓값은 거듭제곱의 노름의 n제곱근의 극한이자 하한이다. 모든 영 아닌 원소가 가역인 바나흐 대수는 복소수체뿐이고, 교환하는 두 원소의 합과 곱의 스펙트럼 반지름은 각각 반지름의 합과 곱 이하이다.
requires: [banach-algebra, nth-root, spectral-radius, geometric-sequence-limit, spectrum-of-an-operator, continuous-on-compact-is-uniformly-continuous, roots-of-unity, limits-of-nth-roots]
proof: full
sources:
  - ref: thill-normed-star-algebras
    loc: "(5.2), (5.3) (p.17), (5.6) the Spectral Radius Formula (p.19), (6.2) Gelfand, Mazur (p.20), (6.4) (p.20), (6.5) (p.21)"
    checked: original
    note: "(1), (2), (3), (4)와 (5)의 (i)의 둘째 등식에 해당한다. 출처는 |λ| 가 하한과 같은 점이 있다는 것을 멱급수의 수렴 반지름과 수렴원 위의 특이점으로 증명한다. 이 항목은 1 의 n제곱근에서의 평균과 고른 연속으로 증명한다. 하한이 0 인 경우의 논법과 (4)의 증명의 뼈대는 출처와 같다."
  - ref: arcozzi-functional-analysis
    loc: "6.1.2절, Theorem 6.4 (pp.138–139); 6.1.5절, Theorem 6.7 (Gelfand) (p.143); Theorem 6.12 (Mazur) (pp.156–157); 4.4.3절의 Theorem 4.10 (p.109)"
    checked: original
    note: "(1)의 공집합이 아니라는 것, (2)의 (i), (3)에 해당한다. Theorem 4.10 은 '거듭 적분하는 작용소'와 같은 식의 작용소를 L² 에서 다루어 스펙트럼이 {0} 이라는 것을 보인다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2.3.2 Theorem (p.7)"
    checked: original
    note: "출처는 선택 공리를 전혀 쓰지 않는 증명이 있다고 적고 문헌을 가리키며, 증명을 싣지 않는다."
  - ref: mathlib4-banach-spaces-and-algebras
    loc: "Mathlib/Analysis/Normed/Algebra/GelfandFormula.lean:139 pow_eNorm_pow_one_div_tendsto_nhds_spectralRadius, :190 Complex.nonempty_spectrum, :256 의 Gelfand–Mazur 정리"
    checked: original
    note: "차례로 (2)의 (i), (1), (3)에 해당하는 형식 진술이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
바나흐 대수 $A$, 노름 $\lVert \cdot \rVert_A$, 단위원 $1$, 스펙트럼 $\operatorname{Sp}_A(a)$, 닫힌 부분대수는 [[banach-algebra|바나흐 대수]]의 것이다. $0$ 이상인 실수의 $n$제곱근 $\sqrt[n]{t}$는 [[nth-root|n제곱근]]의 것이다. $A$는 바나흐 대수이고 $a, b \in A$이다. 다음이 성립한다.

1. (공집합이 아니다) $\operatorname{Sp}_A(a) \ne \emptyset$이다. $\operatorname{Sp}_A(a)$는 콤팩트이므로 절댓값에 최댓값이 있다.
   $$
   \operatorname{spr}(a) = \max\{|\lambda| : \lambda \in \operatorname{Sp}_A(a)\}
   $$
   을 $a$의 **스펙트럼 반지름**(spectral radius)이라 한다.
2. (**스펙트럼 반지름 공식**, spectral radius formula)
   - (i) $n$번째 항이 $\sqrt[n]{\lVert a^n \rVert_A}$인 실수열은 수렴하고
     $$
     \begin{aligned}
     &\operatorname{spr}(a) \\
     &\quad = \lim_{n \to \infty} \sqrt[n]{\lVert a^n \rVert_A} \\
     &\quad = \inf\{\sqrt[n]{\lVert a^n \rVert_A} : n \in \mathbb{N}\}
     \end{aligned}
     $$
     이다. 특히 $\operatorname{spr}(a) \le \lVert a \rVert_A$이다.
   - (ii) $\alpha > \operatorname{spr}(a)$인 실수 $\alpha$마다 실수 $C > 0$이 있어, $0$ 이상인 모든 정수 $n$에서 $\lVert a^n \rVert_A \le C \alpha^n$이다.
   - (iii) $|\lambda| > \operatorname{spr}(a)$인 복소수 $\lambda$에서 $\lambda^{-n-1} a^n$($n \ge 0$)의 급수는 절대수렴하고 그 합은 $(\lambda 1 - a)^{-1}$이다.
3. (**겔판트–마주르 정리**, Gelfand–Mazur theorem) $A$의 $0$이 아닌 원소가 모두 가역원이면 $A = \{\lambda 1 : \lambda \in \mathbb{C}\}$이고, $\lambda$를 $\lambda 1$로 보내는 함수는 $\mathbb{C}$에서 $A$로 가는, 노름을 보존하는 전단사 $\mathbb{C}$-대수 준동형이다.
4. (교환하는 원소) $ab = ba$이면
   $$
   \begin{aligned}
   \operatorname{spr}(ab) &\le \operatorname{spr}(a)\operatorname{spr}(b), \\
   \operatorname{spr}(a + b) &\le \operatorname{spr}(a) + \operatorname{spr}(b)
   \end{aligned}
   $$
   이다.
5. (따름)
   - (i) 모든 자연수 $k$에서 $\operatorname{spr}(a^k) = \operatorname{spr}(a)^k$이다. $\operatorname{spr}(ab) = \operatorname{spr}(ba)$이다. $\operatorname{spr}(a) = 0$인 것은 정확히 $\operatorname{Sp}_A(a) = \{0\}$일 때이다.
   - (ii) $B$가 $A$의 닫힌 부분대수이고 $b \in B$이면 $B$에서 구한 $\operatorname{spr}(b)$와 $A$에서 구한 것이 같다.
   - (iii) 바나흐 대수의 (3)의 등식은 상수 다항식에서도 성립한다. 곧 모든 $p \in \mathbb{C}[X]$에서 $\operatorname{Sp}_A(p(a)) = \{p(\lambda) : \lambda \in \operatorname{Sp}_A(a)\}$이다.
   - (iv) $X \ne \{0_X\}$가 $\mathbb{C}$ 위의 바나흐 공간이고 $T \in \mathscr{L}(X)$이면 $\operatorname{Sp}(T) \ne \emptyset$이고, 그 절댓값의 최댓값은 $\sqrt[n]{\lVert T^n \rVert_{\mathrm{op}}}$의 극한이다.
   - (v) 바나흐 대수 $M_{n \times n}(\mathbb{C})$에서 이 항목의 스펙트럼 반지름은 [[spectral-radius|스펙트럼 반지름]]의 것과 같다.
:::

:::english
Banach algebras $A$, the unit $1$, spectra $\operatorname{Sp}_A(a)$ and closed subalgebras are as in the entry on Banach algebras, and $\sqrt[n]{t}$ is the $n$th root of a nonnegative real number. Let $A$ be a Banach algebra and $a, b \in A$.

1. (Nonempty) $\operatorname{Sp}_A(a) \ne \emptyset$. Being compact, it has an element of largest absolute value; $\operatorname{spr}(a) = \max\{|\lambda| : \lambda \in \operatorname{Sp}_A(a)\}$ is the spectral radius of $a$.
2. (Spectral radius formula) (i) The sequence $\sqrt[n]{\lVert a^n \rVert_A}$ converges, and its limit and its infimum both equal $\operatorname{spr}(a)$. In particular $\operatorname{spr}(a) \le \lVert a \rVert_A$. (ii) For every real $\alpha > \operatorname{spr}(a)$ there is $C > 0$ with $\lVert a^n \rVert_A \le C\alpha^n$ for all integers $n \ge 0$. (iii) If $|\lambda| > \operatorname{spr}(a)$, the series of $\lambda^{-n-1}a^n$, $n \ge 0$, converges absolutely with sum $(\lambda 1 - a)^{-1}$.
3. (Gelfand–Mazur theorem) If every nonzero element of $A$ is invertible, then $A = \{\lambda 1 : \lambda \in \mathbb{C}\}$, and sending $\lambda$ to $\lambda 1$ is a norm-preserving bijective algebra homomorphism $\mathbb{C} \to A$.
4. (Commuting elements) If $ab = ba$, then $\operatorname{spr}(ab) \le \operatorname{spr}(a)\operatorname{spr}(b)$ and $\operatorname{spr}(a+b) \le \operatorname{spr}(a) + \operatorname{spr}(b)$.
5. (Consequences) (i) $\operatorname{spr}(a^k) = \operatorname{spr}(a)^k$ for natural numbers $k$; $\operatorname{spr}(ab) = \operatorname{spr}(ba)$; and $\operatorname{spr}(a) = 0$ exactly when $\operatorname{Sp}_A(a) = \{0\}$. (ii) For $b$ in a closed subalgebra $B$, the spectral radius computed in $B$ equals that computed in $A$. (iii) The equality $\operatorname{Sp}_A(p(a)) = \{p(\lambda) : \lambda \in \operatorname{Sp}_A(a)\}$ holds for constant polynomials too, hence for every $p \in \mathbb{C}[X]$. (iv) If $X \ne \{0_X\}$ is a complex Banach space and $T \in \mathscr{L}(X)$, then $\operatorname{Sp}(T) \ne \emptyset$ and the largest absolute value in it is the limit of $\sqrt[n]{\lVert T^n \rVert_{\mathrm{op}}}$. (v) In the Banach algebra $M_{n \times n}(\mathbb{C})$ the spectral radius here agrees with the one in the entry on the spectral radius of a matrix.
:::

## 직관

노름 $\lVert a \rVert_A$는 $a$를 한 번 곱할 때 얼마나 커질 수 있는지를 잽니다. 거듭 곱할 때의 평균적인 크기는 이보다 작을 수 있습니다. 첫 번째 곱에서 크게 늘어난 것이 두 번째 곱에서 다시 줄어들기도 하기 때문입니다. $\sqrt[n]{\lVert a^n \rVert_A}$는 $n$번 곱할 때 한 번마다의 평균이고, 공식은 그 극한이 스펙트럼에서 가장 먼 점의 거리라고 말합니다.

등식의 두 쪽은 성격이 다릅니다. 한쪽은 노름으로 재고, 다른 쪽은 가역인지만 묻습니다. 그래서 공식은 양쪽으로 쓸모가 있습니다. 노름을 같은 위상을 주는 다른 노름으로 바꾸어도 극한이 변하지 않는 까닭을 알려 주고, 더 큰 대수에서 스펙트럼이 줄어들어도 가장 바깥의 점은 남는다는 것을 알려 줍니다.

증명에서 어려운 쪽은 반지름이 $r$인 원 밖과 그 위가 모두 스펙트럼 밖일 수 없다는 것입니다. 보통은 역을 정칙함수로 보고 급수의 수렴 반지름을 따집니다. 여기서는 $1$의 $n$제곱근으로 평균을 내는 방법을 씁니다. 원 위에 고르게 놓은 $n$개의 점에서 역을 평균하면 $a^n$만 남습니다. 그래서 역이 연속이라는 사실만으로 $a^n$의 크기를 알 수 있습니다.

## 증명

:::idea
$r = \inf \sqrt[n]{\lVert a^n \rVert_A}$로 둔다. 스펙트럼의 점은 절댓값이 $r$ 이하이다. $|\lambda| \ge r$인 점이 모두 스펙트럼 밖이라고 가정하면 $(1 - a/\mu)^{-1}$은 $r \le |\mu| \le 2r$에서 고르게 연속이다. 이 함수를 원 위의 $n$개의 점에서 평균한 값은 $(1 - a^n/\mu^n)^{-1}$이다. $|\mu| > r$이면 이것이 $1$로 가고, 고른 연속 때문에 $|\mu| = r$에서도 $1$로 가야 한다. 그러면 $a^n/r^n \to 0$인데 이것은 $\lVert a^n \rVert_A \ge r^n$에 어긋난다.
:::

:::hint
$\omega = \exp(2\pi i/n)$일 때 $q_j = \sum_{k=0}^{n-1} \omega^{jk} X^k$로 두고 $(1 - \omega^j X)q_j$와 $\sum_j q_j$를 계산하라.
:::

:::hint
(4)의 합에서는 $(a + b)^n$을 전개한 계수가 $(\alpha + \beta)^n$을 전개한 계수와 같다는 것을 쓰라.
:::

:::proof
$\nu_n = \lVert a^n \rVert_A$, $r = \inf\{\sqrt[n]{\nu_n} : n \in \mathbb{N}\}$으로 둔다. 모든 자연수 $n$에서 $r^n \le \nu_n$이다.

**거듭제곱의 어림.** $\alpha > r$라 하자. $\sqrt[m]{\nu_m} < \alpha$, 곧 $\nu_m < \alpha^m$인 자연수 $m$이 있다. $C$를 $0 \le s < m$에서의 $\alpha^{-s} \nu_s$의 최댓값이라 하자. $s = 0$에서의 값이 $1$이므로 $C \ge 1$이다. $n = qm + s$($q \ge 0$, $0 \le s < m$)이면
$$
\nu_n \le \nu_m^{\,q}\, \nu_s \le \alpha^{qm}\, \nu_s \le C\alpha^n
$$
이다. 이제 $r < \alpha' < \alpha$인 $\alpha'$에 대한 상수를 $C'$이라 하면 $\nu_n \le C'\alpha'^n$이고, [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 충분히 큰 모든 $n$에서 $C'(\alpha'/\alpha)^n \le 1$이므로 $r \le \sqrt[n]{\nu_n} \le \alpha$이다. $\alpha$는 $r$보다 큰 아무 수이므로 $\sqrt[n]{\nu_n}$은 $r$로 수렴한다.

**스펙트럼의 점은 $r$ 이하이다.** $\lambda \in \operatorname{Sp}_A(a)$이면 바나흐 대수의 (1)에 의해 $\lambda \in \operatorname{Sp}(L_a)$이고, [[spectrum-of-an-operator|작용소의 스펙트럼]]의 (6)에 의해 모든 자연수 $n$에서 $|\lambda|^n \le \lVert (L_a)^n \rVert_{\mathrm{op}} = \nu_n$이다. 따라서 $|\lambda| \le r$이다.

**절댓값이 $r$ 이상인 점이 있다.** $|\lambda| \ge r$인 모든 $\lambda$가 $\operatorname{Sp}_A(a)$ 밖에 있다고 가정하고 모순을 얻는다.

$r = 0$이면 $0 \notin \operatorname{Sp}_A(a)$이므로 $a$는 가역원이다. 모든 $n$에서 $1 = \lVert a^n (a^{-1})^n \rVert_A \le \nu_n \lVert a^{-1} \rVert_A^n$이므로 $\sqrt[n]{\nu_n} \ge \lVert a^{-1} \rVert_A^{-1} > 0$이다. 이것은 $r = 0$에 어긋난다.

$r > 0$이라 하자. $K = \{\mu \in \mathbb{C} : r \le |\mu| \le 2r\}$는 콤팩트이고, $\mu \in K$에서
$$
F(\mu) = \mu(\mu 1 - a)^{-1} = (1 - \mu^{-1}a)^{-1}
$$
로 정한 $F : K \to A$는 바나흐 대수의 (2)의 (iii)에 의해 연속이다. [[continuous-on-compact-is-uniformly-continuous|콤팩트 거리공간 위의 연속 사상은 고르게 연속이다]]의 (1)에 의해 $F$는 고르게 연속이다.

$n$을 자연수, $\omega = \exp(2\pi i/n)$이라 하자. $0 \le j \le n - 1$에서 다항식 $q_j = \sum_{k=0}^{n-1} \omega^{jk}X^k$를 생각한다. 망원 합에 의해 $(1 - \omega^jX)q_j = 1 - X^n$이다. $1 \le k \le n - 1$이면 [[roots-of-unity|1 의 n제곱근]]의 (1)에 의해 $\omega^k \ne 1$이고 $(1 - \omega^k)\sum_{j=0}^{n-1} \omega^{jk} = 1 - \omega^{nk} = 0$이므로 $\sum_{j=0}^{n-1} q_j = n$이다. $\mu \in K$이고 $c = \mu^{-1}a$라 하자. $\omega^{-j}\mu \in K$이고 $F(\omega^{-j}\mu) = (1 - \omega^jc)^{-1}$이므로 $q_j(c) = F(\omega^{-j}\mu)(1 - c^n)$이다. $j$에 대하여 더하면 $n1 = \bigl(\sum_j F(\omega^{-j}\mu)\bigr)(1 - c^n)$이고 인수들은 서로 교환하므로
$$
(1 - \mu^{-n}a^n)^{-1} = \frac{1}{n}\sum_{j=0}^{n-1} F(\omega^{-j}\mu)
$$
이다. 왼쪽을 $G_n(\mu)$라 하자.

$\varepsilon > 0$이라 하자. $F$가 고르게 연속이므로 실수 $s$를 $r < s \le 2r$이고, $|\mu - \mu'| = s - r$인 모든 $\mu, \mu' \in K$에서 $\lVert F(\mu) - F(\mu') \rVert_A < \varepsilon$이도록 잡을 수 있다. $|\omega^{-j}s - \omega^{-j}r| = s - r$이므로 모든 $n$에서 $\lVert G_n(s) - G_n(r) \rVert_A < \varepsilon$이다. $r < \alpha < s$인 $\alpha$로 앞의 어림을 쓰면 $s^{-n}a^n$은 $0$으로 수렴하고, 역이 연속이므로 $G_n(s)$는 $1$로 수렴한다. 따라서 충분히 큰 모든 $n$에서 $\lVert G_n(r) - 1 \rVert_A < 2\varepsilon$이다. $\varepsilon$은 아무 양수이므로 $G_n(r)$은 $1$로 수렴한다. 다시 역이 연속이므로 $1 - r^{-n}a^n$은 $1$로 수렴하고 $r^{-n}\nu_n$은 $0$으로 수렴한다. 이것은 $r^n \le \nu_n$에 어긋난다.

**(1)과 (2).** 방금 보인 것에서 $\operatorname{Sp}_A(a) \ne \emptyset$이고 $\operatorname{spr}(a) = r$이다. 이것이 (1)과 (2)의 (i)이고, (ii)는 거듭제곱의 어림이다. (iii)에서는 $\operatorname{spr}(a) < \alpha < |\lambda|$인 $\alpha$를 잡으면 $|\lambda|^{-n}\nu_n \le C(\alpha/|\lambda|)^n$이므로, 바나흐 대수의 (2)의 (ii)를 $\lambda^{-1}a$에 쓰고 $\lambda^{-1}$을 곱한다.

**(3).** $a \in A$라 하자. (1)에 의해 $\lambda \in \operatorname{Sp}_A(a)$가 있다. $\lambda 1 - a$는 가역원이 아니므로 가정에 의해 $0$이고 $a = \lambda 1$이다. $\lVert \lambda 1 \rVert_A = |\lambda|$이므로 $\lambda$를 $\lambda 1$로 보내는 함수는 노름을 보존하고 단사이다.

**(4).** $\alpha > \operatorname{spr}(a)$, $\beta > \operatorname{spr}(b)$이고 (2)의 (ii)의 상수를 $C$, $C'$이라 하자. $(ab)^n = a^nb^n$이므로 $\lVert (ab)^n \rVert_A \le CC'(\alpha\beta)^n$이다. [[limits-of-nth-roots|n제곱근의 극한]]의 (1)에 의해 $\sqrt[n]{CC'}$은 $1$로 수렴하므로 $\operatorname{spr}(ab) \le \alpha\beta$이다.

합에 대해서는 먼저 다음을 본다. $0$ 이상인 정수 $n$마다 $0$ 이상인 정수 $c_0, \dots, c_n$이 있어, $uv = vu$인 아무 환의 원소 $u$, $v$에서 $(u + v)^n = \sum_{j=0}^{n} c_j u^j v^{n-j}$이다. $n = 0$이면 $c_0 = 1$이다. $n$에서 성립하면 $u + v$를 곱하고 같은 꼴의 항을 모아 $n + 1$의 계수 $c_{j-1} + c_j$를 얻는다($c_{-1} = c_{n+1} = 0$). 계수는 환과 원소에 상관없다. 이것을 $A$의 $a$, $b$와 $\mathbb{R}$의 $\alpha$, $\beta$에 쓰면
$$
\begin{aligned}
&\lVert (a + b)^n \rVert_A \\
&\quad \le \sum_{j=0}^{n} c_j\, C\alpha^j\, C'\beta^{n-j} \\
&\quad = CC'(\alpha + \beta)^n
\end{aligned}
$$
이고, 앞에서처럼 $\operatorname{spr}(a + b) \le \alpha + \beta$이다. $\alpha$와 $\beta$는 $\operatorname{spr}(a)$와 $\operatorname{spr}(b)$에 얼마든지 가깝게 잡을 수 있으므로 두 부등식이 나온다.

**(5).** (i)의 첫 등식은 바나흐 대수의 (3)을 $p = X^k$에 쓴 것이고, 둘째는 바나흐 대수의 (2)의 (vii)에서 두 스펙트럼이 $0$을 빼면 같다는 것에서 나온다. 셋째는 (1)에서 나온다. (ii)에서 공식 (2)의 오른쪽은 $b$의 거듭제곱의 노름에만 따른다. (iii) $p = c$이면 $p(a) = c1$이고 양쪽이 $\{c\}$이다. 오른쪽에 (1)을 썼다. (iv)는 바나흐 대수의 (4)의 (i)과 (1), (2)이다. (v) 바나흐 대수의 (4)의 (iii)에 의해 두 경우 모두 고윳값의 절댓값의 최댓값이다.
:::

## 예시와 반례

:::example[노름과 스펙트럼 반지름이 다른 행렬]
$M_{2 \times 2}(\mathbb{C})$에서 $(1,1)$, $(1,2)$, $(2,2)$ 성분이 $1$이고 $(2,1)$ 성분이 $0$인 $a$를 봅시다. 고윳값은 $1$뿐이므로 $\operatorname{spr}(a) = 1$입니다. $a^n$의 $(1,2)$ 성분은 $n$이고 $\lVert a^n \rVert = \frac{1}{2}(n + \sqrt{n^2 + 4})$입니다. $n$제곱근은 $n = 1$에서 약 $1.618$, $n = 10$에서 약 $1.260$, $n = 100$에서 약 $1.047$로 $1$에 다가갑니다. 모든 $n$에서 $1$보다 큽니다.
:::

:::example[거듭 적분하는 작용소]
복소수값 연속함수의 공간 $X = C([0, 1], \mathbb{C})$에서 $(Vf)(t) = \int_0^t f(s)\,ds$라 합시다. $n$에 대한 귀납법으로 $|(V^nf)(t)| \le \frac{t^n}{n!}\lVert f \rVert_\infty$이고, 값이 $1$인 함수에서 $t = 1$일 때 등호가 성립합니다. 그래서 $\lVert V^n \rVert_{\mathrm{op}} = \frac{1}{n!}$입니다. 모든 $\varepsilon > 0$에서 $\frac{1}{n!}\varepsilon^{-n}$은 $0$으로 가므로 $\operatorname{spr}(V) = 0$이고 $\operatorname{Sp}(V) = \{0\}$입니다. $V$의 어떤 거듭제곱도 $o$가 아닙니다.
:::

:::counterexample[교환하지 않는 두 원소의 합]
$M_{2 \times 2}(\mathbb{C})$에서 $(1,2)$ 성분만 $1$인 행렬을 $a$, $(2,1)$ 성분만 $1$인 행렬을 $b$라 합시다. $a^2 = b^2 = 0$이므로 $\operatorname{spr}(a) = \operatorname{spr}(b) = 0$입니다. 그러나 $(a + b)^2 = 1$이므로 $\operatorname{spr}(a + b) = 1$이고, $ab$는 대각성분이 $1$, $0$인 대각행렬이므로 $\operatorname{spr}(ab) = 1$입니다. (4)의 두 부등식이 모두 깨집니다.
:::

:::counterexample[실수 스칼라에서의 빈 스펙트럼]
$\mathbb{R}^2$에서 $R(x_1, x_2) = (-x_2, x_1)$의 거듭제곱은 모두 노름이 $1$이지만, 실수 가운데 $R$의 스펙트럼에 드는 것은 없습니다. 실수를 스칼라로 하는 대수 $\{s\,i + tR : s, t \in \mathbb{R}\}$에서는 $0$이 아닌 원소가 모두 가역이지만 이 대수는 $\mathbb{R}$이 아닙니다. 스칼라가 복소수라는 것을 (1)과 (3)에서 씁니다.
:::

## 확인 질문

:::check[$\lVert a^2 \rVert_A = \lVert a \rVert_A^2$이고 $a^2$, $a^4$, …에서도 같은 일이 되풀이되면 $\operatorname{spr}(a)$는 얼마인가?]
$m = 2^k$에서 $\lVert a^m \rVert_A = \lVert a \rVert_A^m$이므로 $\sqrt[m]{\lVert a^m \rVert_A} = \lVert a \rVert_A$입니다. 수열의 극한은 부분수열의 극한과 같으므로 $\operatorname{spr}(a) = \lVert a \rVert_A$입니다.
:::

:::check[$\operatorname{spr}(a) < 1$인 것과 $a^n$이 $0$으로 수렴하는 것은 같은 말인가?]
그렇습니다. $\operatorname{spr}(a) < \alpha < 1$이면 $\lVert a^n \rVert_A \le C\alpha^n$이 $0$으로 갑니다. 거꾸로 $a^n$이 $0$으로 가면 $\lVert a^n \rVert_A < 1$인 $n$이 있고 $\operatorname{spr}(a) \le \sqrt[n]{\lVert a^n \rVert_A} < 1$입니다.
:::
