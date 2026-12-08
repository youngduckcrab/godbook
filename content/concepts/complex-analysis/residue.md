---
title: 유수
title_en: Residues
aliases: [유수, Res, residue]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "고립 특이점 a 에서 정칙함수 f 의 로랑 전개의 (z − a)^{−1} 의 계수를 f 의 a 에서의 유수 Res(f, a) 라 한다. 유수는 a 를 중심으로 하는 작은 원 위의 f 의 적분을 2πi 로 나눈 값이고, a 둘레의 작은 구멍 뚫린 원판에서의 값만으로 정해지며, 함수에 대해 선형이다. 제거가능 특이점의 유수는 0 이고, 거듭제곱 (z − a)^k 의 유수는 k = −1 일 때만 1 이고 나머지는 0 이다."
requires: [isolated-singularity, riemann-removable-singularity-theorem, pole-and-its-order, laurent-expansion-on-punctured-disk, complex-number, complex-field, power-of-a-complex-number, complex-plane-as-metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, complex-derivative, complex-derivative-rules, primitive-and-path-integral, path-in-the-complex-plane, path-integral, definition-of-pi, integrals-over-circles, adding-or-removing-an-element]
sources:
  - ref: lebl-guide-complex-analysis
    loc: "5.3절 Residue theorem, Definition 5.3.1 과 그 뒤 문단 (p.131); Proposition 5.3.3 과 증명 (p.133); 5.3절 첫 문단 (p.131), Example 5.3.6 (p.134)"
    checked: original
    note: "출처 Definition 5.3.1(p.131)은 고립 특이점 p 에서 구멍 뚫린 원판 Δ_r(p) \\ {p} 위의 로랑 전개의 (z − p)^{−1} 의 계수 c_{−1} 을 유수 Res(f; p) 라 정의하고, 바로 뒤 문단에서 충분히 작은 s > 0 에서 Res(f; p) = (2πi)^{−1}∫_{∂Δ_s(p)} f 라고 적는다(이 항목 (1)). 출처는 로랑 계수를 양쪽으로 무한한 하나의 열 c_n 으로 쓴다. 이 사이트는 로랑 계수를 두 열 (c_k)_{k≥0}, (d_k)_{k≥1} 로 쓰므로 유수는 d_1 이고, 기호는 세미콜론 대신 쉼표를 써서 Res(f, a) 로 쓴다. 출처 Proposition 5.3.3(p.133)은 f 가 p 의 열린 근방에서 정칙이고 g 가 p 에서 고립 특이점을 가지면 Res(f + g; p) = Res(g; p) 라는 것이고 증명은 작은 원 위의 적분이다. 이 항목 (4)의 (ii)가 같은 내용을, 더하는 함수가 p 를 제거가능 특이점으로 갖는 꼴로 진술한다. 이 항목은 (1)–(4)를 로랑 전개의 원 위 적분 공식, 국소성, 선형성, 채운 함수가 있을 때 음의 계수가 모두 0 이라는 진술로 증명한다. 5.3절 첫 문단(p.131)은 (z − p)^n 가운데 Δ_r(p) ∖ {p} 에서 원시함수가 없는 것은 (z − p)^{−1} 뿐이라 적는데, (5)에서 거듭제곱의 유수가 k = −1 일 때만 0 이 아닐 수 있다는 것과 같은 관찰이다. Example 5.3.6(p.134)은 부분분수 1/(1 + z²) = (i/2)/(z + i) − (i/2)/(z − i) 를 적고 i 에서의 유수를 그 꼴에서 읽는 계산을 포함한다. 예시 '부분분수로 읽는 두 유수' 는 같은 발상이다."
  - ref: beck-first-course-complex-analysis
    loc: "Residues 절, 절 첫 문단과 Definition, source/sec_residues.ptx:6–34; Proposition prop_residueAsLimit (a), source/sec_residues.ptx:104–127; Laurent Series 절, Corollary cor_firstresidue, source/sec_LaurentSeries.ptx:349–366; Residues 절, sin(z)/z³ 의 예, source/sec_residues.ptx:198–224; 9장 연습문제, source/exercises-chap9.ptx:256–264"
    checked: original
    note: "출처의 정의(22–34줄)는 고립 특이점 z_0 에서의 로랑 급수 Σ c_k (z − z_0)^k 의 c_{−1} 을 유수라 하고 Res_{z=z_0}(f(z)) 또는 Res(f(z), z=z_0) 로 쓴다. 그 앞 문단(6–21줄)은 로랑 급수의 구멍 뚫린 수렴 원판 안의 양의 방향의 단순 닫힌 경로 γ 가 z_0 을 안에 두면 ∫_γ f = 2πi c_{−1} 이라고 적는다. 이 항목 (1)은 경로를 원 γ_{a,r} 로만 둔다. Proposition prop_residueAsLimit (a)(104–127줄)는 제거가능 특이점의 유수가 0 이라는 것으로 이 항목 (4)의 (i)이다. 앞 문단이 이어받는 Corollary cor_firstresidue(sec_LaurentSeries.ptx:349–366)가 그 적분 공식이다. Residues 절의 예(198–224줄)는 sin(z)/z³ 가 0 에서 이중극을 갖고 유수가 0 임을 계산한다. 반례 '유수가 0 인 극' 은 같은 현상을 1/z² 로 보인다. 9장 연습문제(256–264줄)는 f 가 짝함수이면 0 에서의 유수가 0 임을 보이게 하는데, 1/z² 은 짝함수이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
고립 특이점, 제거가능 특이점, 채운 함수, 유한 개의 점을 뺀 집합에서의 고립 특이점은 [[isolated-singularity|고립 특이점]]의 것이다. 한 점에서의 로랑 계수와 로랑 전개는 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 것이다. 복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산은 [[complex-field]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. $\mathbb{C}$의 거리와 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 $(\mathbb{C}, d)$에서의 것이다. 정칙함수는 [[complex-derivative|복소 미분]], 함수의 제한 $f|_A$는 [[adding-or-removing-an-element]]의 것이다. 원 경로 $\gamma_{a,r}$는 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

아래에서 $G$는 $(\mathbb{C}, d)$의 열린집합이고 $a \in G$이며, $f : G - \{a\} \to \mathbb{C}$는 정칙함수이다. 곧 $a$는 $f$의 고립 특이점이다.

**유수.** $f$의 $a$에서의 로랑 계수를 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 할 때, 복소수
$$
\operatorname{Res}(f, a) = d_1
$$
을 $f$의 $a$에서의 **유수**(residue)라 한다. $d_1$은 로랑 전개에서 $(z - a)^{-1}$의 계수이다. $G$는 $f$의 정의역에 $a$를 더한 집합이므로 유수는 $f$와 $a$로 정해진다.

$Z \subseteq G$가 유한집합이고 $f : G - Z \to \mathbb{C}$가 정칙함수이며 $z_0 \in Z$이면, [[isolated-singularity|고립 특이점]]의 (6)에 의해 $z_0$은 $G_0 = G - (Z - \{z_0\})$를 위 정의의 $G$로 둔 $f$의 고립 특이점이다. 이때 $\operatorname{Res}(f, z_0)$은 그렇게 본 $f$의 $z_0$에서의 유수이다.

다음이 성립한다.

1. (원 위의 적분) $R$이 양의 실수이고 $B(a, R) \subseteq G$이며 $0 < r < R$이면
   $$
   \operatorname{Res}(f, a) = \frac{1}{2\pi i} \int_{\gamma_{a,r}} f
   $$
   이다.
2. (**국소성**)
   - (i) $U$가 열린집합이고 $a \in U \subseteq G$이면 $\operatorname{Res}(f|_{U - \{a\}}, a) = \operatorname{Res}(f, a)$이다.
   - (ii) $G'$이 열린집합이고 $a \in G'$이며 $g : G' - \{a\} \to \mathbb{C}$가 정칙함수라 하자. 어떤 실수 $r > 0$에서 $B(a, r) \subseteq G \cap G'$이고 $0 < |z - a| < r$인 모든 복소수 $z$에서 $f(z) = g(z)$이면 $\operatorname{Res}(g, a) = \operatorname{Res}(f, a)$이다.
3. (선형성) $g : G - \{a\} \to \mathbb{C}$가 정칙함수이고 $\lambda$가 복소수이면, $z$에서의 값이 $\lambda f(z) + g(z)$인 함수 $\lambda f + g : G - \{a\} \to \mathbb{C}$는 정칙함수이고
   $$
   \begin{aligned}
   &\operatorname{Res}(\lambda f + g, a) \\
   &\quad = \lambda \operatorname{Res}(f, a) + \operatorname{Res}(g, a)
   \end{aligned}
   $$
   이다.
4. (제거가능 특이점)
   - (i) $a$가 $f$의 제거가능 특이점이면 $\operatorname{Res}(f, a) = 0$이다.
   - (ii) $q : G - \{a\} \to \mathbb{C}$가 정칙함수이고 $a$가 $q$의 제거가능 특이점이면 $\operatorname{Res}(q + f, a) = \operatorname{Res}(f, a)$이다. 특히 $F : G \to \mathbb{C}$가 정칙함수이면 $\operatorname{Res}(F|_{G - \{a\}} + f, a) = \operatorname{Res}(f, a)$이다.
5. (거듭제곱) $b$가 복소수이고 $k$가 정수일 때, $z$에서의 값이 $(z - b)^k$인 함수 $\mathbb{C} - \{b\} \to \mathbb{C}$를 $p_k$라 하자(이 번호 안의 이름). $p_k$는 정칙함수이고, 복소수 $\lambda$에 대하여
   $$
   \operatorname{Res}(\lambda p_k, b) =
   \begin{cases}
   \lambda & (k = -1), \\
   0 & (k \ne -1)
   \end{cases}
   $$
   이다.
:::

:::english
Isolated singularities, removable singularities, filled functions, and isolated singularities on a set with finitely many points removed are those of the entry on isolated singularities. Laurent coefficients and the Laurent expansion at a point are those of the entry on the Laurent expansion on a punctured disk. Complex numbers and $i$ are those of the entry on complex numbers, the operations of the field $\mathbb{C}$ those of the entry on the field of complex numbers, and powers (negative integer exponents only for nonzero complex numbers) those of the entry on powers of a complex number. The metric of $\mathbb{C}$ and open balls $B(a, R)$ are those of the entry on the metric of the complex plane, and open sets are those of the entry on open sets in a metric space, in $(\mathbb{C}, d)$. Holomorphic functions are those of the entry on the complex derivative, and restrictions $f|_A$ those of the entry on adding or removing an element. The circle path $\gamma_{a,r}$ is that of the entry on paths, path integrals those of the entry on path integrals, and $\pi$ that of the entry on the definition of pi.

Below, $G$ is an open set of $(\mathbb{C}, d)$, $a \in G$, and $f : G - \{a\} \to \mathbb{C}$ is a holomorphic function; that is, $a$ is an isolated singularity of $f$.

**Residue.** If the Laurent coefficients of $f$ at $a$ are $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$, the complex number
$$
\operatorname{Res}(f, a) = d_1
$$
is called the **residue** of $f$ at $a$. The number $d_1$ is the coefficient of $(z - a)^{-1}$ in the Laurent expansion. Since $G$ is the domain of $f$ with $a$ added, the residue is determined by $f$ and $a$.

If $Z \subseteq G$ is a finite set, $f : G - Z \to \mathbb{C}$ is a holomorphic function and $z_0 \in Z$, then by (6) of the entry on isolated singularities, $z_0$ is an isolated singularity of $f$ with $G_0 = G - (Z - \{z_0\})$ in place of $G$ in the definition above. Then $\operatorname{Res}(f, z_0)$ is the residue at $z_0$ of $f$ regarded in this way.

The following hold.

1. (Integral over a circle) If $R$ is a positive real number with $B(a, R) \subseteq G$ and $0 < r < R$, then
   $$
   \operatorname{Res}(f, a) = \frac{1}{2\pi i} \int_{\gamma_{a,r}} f.
   $$
2. (**Locality**)
   - (i) If $U$ is an open set with $a \in U \subseteq G$, then $\operatorname{Res}(f|_{U - \{a\}}, a) = \operatorname{Res}(f, a)$.
   - (ii) Let $G'$ be an open set with $a \in G'$ and $g : G' - \{a\} \to \mathbb{C}$ a holomorphic function. If for some real $r > 0$ we have $B(a, r) \subseteq G \cap G'$ and $f(z) = g(z)$ for all complex $z$ with $0 < |z - a| < r$, then $\operatorname{Res}(g, a) = \operatorname{Res}(f, a)$.
3. (Linearity) If $g : G - \{a\} \to \mathbb{C}$ is a holomorphic function and $\lambda$ is a complex number, then the function $\lambda f + g : G - \{a\} \to \mathbb{C}$ whose value at $z$ is $\lambda f(z) + g(z)$ is holomorphic and
   $$
   \begin{aligned}
   &\operatorname{Res}(\lambda f + g, a) \\
   &\quad = \lambda \operatorname{Res}(f, a) + \operatorname{Res}(g, a).
   \end{aligned}
   $$
4. (Removable singularities)
   - (i) If $a$ is a removable singularity of $f$, then $\operatorname{Res}(f, a) = 0$.
   - (ii) If $q : G - \{a\} \to \mathbb{C}$ is a holomorphic function with $a$ as a removable singularity, then $\operatorname{Res}(q + f, a) = \operatorname{Res}(f, a)$. In particular, if $F : G \to \mathbb{C}$ is a holomorphic function, then $\operatorname{Res}(F|_{G - \{a\}} + f, a) = \operatorname{Res}(f, a)$.
5. (Powers) For a complex number $b$ and an integer $k$, let $p_k$ be the function $\mathbb{C} - \{b\} \to \mathbb{C}$ whose value at $z$ is $(z - b)^k$ (a name used only in this item). Then $p_k$ is holomorphic and, for every complex number $\lambda$,
   $$
   \operatorname{Res}(\lambda p_k, b) =
   \begin{cases}
   \lambda & (k = -1), \\
   0 & (k \ne -1).
   \end{cases}
   $$
:::

## 직관

정칙함수를 닫힌 경로를 따라 적분하면 대부분의 항은 사라집니다. 로랑 전개의 각 항 $(z - a)^k$는 $k \ne -1$이면 구멍 뚫린 원판 위에서 원시함수를 가지므로 원 위의 적분이 $0$이고, $k = -1$인 항만 $2\pi i$를 남깁니다. 그래서 $a$를 한 바퀴 도는 작은 원 위의 적분은 $(z - a)^{-1}$의 계수 하나만 "남긴" 값, 곧 $2\pi i \cdot d_1$입니다. 이 남은 계수가 유수입니다. (1)은 이것을 식으로 적은 것입니다.

유수는 $a$ 둘레의 아주 작은 원 위의 적분으로 정해지므로, $a$에서 조금이라도 떨어진 곳의 함숫값은 상관이 없습니다. (2)의 국소성이 그 말입니다. 또 $a$에서 메워지는 함수는 로랑 전개에 음의 거듭제곱이 하나도 없으므로 유수가 $0$이고, 그런 함수를 더해도 유수는 그대로입니다((4)).

유수가 $0$이라고 해서 $a$가 제거가능 특이점인 것은 아닙니다. 유수는 $(z - a)^{-1}$의 계수 하나만 보므로, $(z - a)^{-2}$처럼 다른 음의 거듭제곱만 있는 극도 유수가 $0$입니다((5)와 아래 반례).

## 증명

:::idea
모두 로랑 계수에 대한 진술을 $d_1$에 쓴 것입니다. (1)은 로랑 전개의 원 위의 적분, (2)는 로랑 계수가 정의역을 줄여도 같다는 것, (3)은 로랑 계수의 선형성, (4)는 채운 함수가 있으면 음의 거듭제곱의 계수가 모두 $0$이라는 것이고, (5)는 (1)과 원 위의 거듭제곱의 적분입니다.
:::

:::hint
(5)에서는 $G = \mathbb{C}$로 두면 모든 $R > 0$에서 $B(b, R) \subseteq G$이므로 (1)을 $r = 1$로 쓸 수 있습니다.
:::

:::proof
$f$의 $a$에서의 로랑 계수를 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$이라 합시다.

**(1)** [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (3)에 의해 $\int_{\gamma_{a,r}} f = 2\pi i\, d_1$입니다. [[definition-of-pi|원주율]]에 의해 $\pi > 0$이므로 $2\pi i \ne 0$이고, 양변을 $2\pi i$로 나누면 $d_1 = (2\pi i)^{-1} \int_{\gamma_{a,r}} f$입니다.

**(2)** (i) $U - \{a\}$는 [[isolated-singularity|고립 특이점]]의 (1)에 의해 열린집합이고 $f|_{U - \{a\}}$는 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 정칙이므로, $a$는 $f|_{U - \{a\}}$의 고립 특이점입니다. 구멍 뚫린 원판 위의 로랑 전개의 (1)의 마지막 문장을 $G' = U$로 쓰면 $f|_{U - \{a\}}$의 $a$에서의 로랑 계수는 $f$의 것과 같으므로, 특히 $(z - a)^{-1}$의 계수가 같습니다.

(ii) $U = B(a, r)$로 두면 $U$는 열린집합이고([[open-ball-is-open|열린 공은 열린집합]]의 (1)) $a \in U \subseteq G \cap G'$입니다. $U - \{a\}$의 점 $z$는 $0 < |z - a| < r$을 만족하므로 $f(z) = g(z)$이고, 따라서 $f|_{U - \{a\}} = g|_{U - \{a\}}$입니다. (i)을 $f$와 $U$에, 또 $g$와 $U$($G'$을 $G$ 자리에 둔 것)에 쓰면
$$
\begin{aligned}
\operatorname{Res}(f, a) &= \operatorname{Res}(f|_{U - \{a\}}, a) \\
&= \operatorname{Res}(g|_{U - \{a\}}, a) \\
&= \operatorname{Res}(g, a)
\end{aligned}
$$
입니다.

**(3)** 구멍 뚫린 원판 위의 로랑 전개의 (7)에 의해 $\lambda f + g$는 정칙함수이고, 그 $a$에서의 로랑 계수의 첫째 음의 계수는 $\lambda d_1 + d'_1$입니다. 여기서 $d'_1 = \operatorname{Res}(g, a)$는 $g$의 $a$에서의 로랑 계수의 첫째 음의 계수입니다.

**(4)** (i) $f$를 $a$에서 채운 함수를 $F$라 하면 $F : G \to \mathbb{C}$는 정칙이고 $G - \{a\}$에서 $f$와 같으므로, 구멍 뚫린 원판 위의 로랑 전개의 (5)에 의해 모든 자연수 $k$에서 $d_k = 0$입니다. 특히 $\operatorname{Res}(f, a) = d_1 = 0$입니다.

(ii) (3)을 $\lambda = 1$과 $q$, $f$에 쓰고(두 함수의 자리를 바꾸어 $q + f = 1 \cdot q + f$로 봅니다) (i)을 $q$에 쓰면 $\operatorname{Res}(q + f, a) = \operatorname{Res}(q, a) + \operatorname{Res}(f, a)$이고, 이것은 $\operatorname{Res}(f, a)$와 같습니다. $F : G \to \mathbb{C}$가 정칙이면 [[isolated-singularity|고립 특이점]]의 (4)의 (i)에 의해 $a$는 $F|_{G - \{a\}}$의 제거가능 특이점이므로 마지막 문장은 앞 문장에서 나옵니다.

**(5)** [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (i)에 의해, $k < 0$이면 $p_k$는 정칙함수이고, $k \ge 0$이면 $z$에서의 값이 $(z - b)^k$인 함수 $\mathbb{C} \to \mathbb{C}$가 정칙함수라서 그 열린집합 $\mathbb{C} - \{b\}$([[isolated-singularity|고립 특이점]]의 (1))로의 제한 $p_k$도 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 정칙함수입니다. 따라서 $b$는 $G = \mathbb{C}$로 둔 $p_k$의 고립 특이점이고, [[complex-derivative-rules|복소 미분의 법칙]]의 (1)에 의해 $\lambda p_k$도 정칙함수입니다. $B(b, 2) \subseteq \mathbb{C}$이므로 (1)을 $R = 2$, $r = 1$로 쓰면
$$
\begin{aligned}
\operatorname{Res}(\lambda p_k, b) &= \frac{1}{2\pi i} \int_{\gamma_{b,1}} \lambda (z - b)^k\,dz \\
&= \frac{\lambda}{2\pi i} \int_{\gamma_{b,1}} (z - b)^k\,dz
\end{aligned}
$$
입니다([[path-integral|경로 적분]]의 (1)). $\gamma_{b,1}$의 상의 점은 $b$가 아니므로 이 적분은 [[integrals-over-circles|원 위의 적분]]의 (1)의 적분과 같고(경로 적분의 (1)의 상 위의 값), 그 값은 $k = -1$이면 $2\pi i$, $k \ne -1$이면 $0$입니다. 따라서 유수는 $k = -1$이면 $\lambda$, 아니면 $0$입니다.
:::

## 예시와 반례

:::example[부분분수로 읽는 두 유수]
$z$에서의 값이 $1/(z(z - 1))$인 함수 $f : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 정칙함수이고, $Z = \{0, 1\}$에서 $0$과 $1$은 각각 $G_0 = \mathbb{C} - \{1\}$, $G_0 = \mathbb{C} - \{0\}$으로 본 고립 특이점입니다([[isolated-singularity|고립 특이점]]의 (6)). $\mathbb{C} - \{0, 1\}$의 모든 $z$에서
$$
\frac{1}{z(z - 1)} = \frac{1}{z - 1} - \frac{1}{z}
$$
입니다(오른쪽을 통분하면 $(z - (z - 1))/(z(z - 1))$입니다).

$0$에서의 유수를 봅시다. $z$에서의 값이 $1/(z - 1)$인 함수 $\mathbb{C} - \{1\} \to \mathbb{C}$는 정칙이므로 그 $\mathbb{C} - \{0, 1\}$로의 제한은 $0$을 제거가능 특이점으로 갖습니다. (5)의 $p_{-1}$을 $b = 0$으로 둔 함수 $\mathbb{C} - \{0\} \to \mathbb{C}$의 유수는 $1$이고, (2)의 (i)을 $U = \mathbb{C} - \{1\}$로 쓰면 그 $\mathbb{C} - \{0, 1\}$로의 제한의 유수도 $1$입니다. (3)과 (4)의 (ii)에 의해 $\operatorname{Res}(f, 0) = -1$입니다. 같은 방법으로 $\operatorname{Res}(f, 1) = 1$입니다.
:::

:::counterexample[유수가 0 인 극]
$z$에서의 값이 $1/z^2$인 함수 $f : \mathbb{C} - \{0\} \to \mathbb{C}$는 (5)의 $p_{-2}$를 $b = 0$으로 둔 것이므로 $\operatorname{Res}(f, 0) = 0$입니다. 그러나 $0$은 $f$의 제거가능 특이점이 아닙니다. $(z - 0) f$는 $z$에서의 값이 $1/z$인 함수이고, $0 < |z| < 1$이면 $|1/z| > 1$이므로 $0$에서 $0$으로 수렴하지 않습니다. 그래서 [[riemann-removable-singularity-theorem|리만 제거가능 특이점 정리]]의 (1)의 (i)과 (iv)가 같다는 것에 의해 $0$은 $f$의 제거가능 특이점이 아닙니다. 같은 까닭으로 $0$은 $(z - 0) f$의 제거가능 특이점도 아니고(그 함수에 $z$를 곱한 것은 값이 $1$인 상수함수라 $0$으로 수렴하지 않습니다), $(z - 0)^2 f$는 값이 $1$인 상수함수라 $0$을 제거가능 특이점으로 가지므로, $0$은 $f$의 [[pole-and-its-order|위수 2인 극]]입니다. 곧 (4)의 (i)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[(1)에서 $B(a, R) \subseteq G$라는 조건을 빼고 아무 반지름의 원을 써도 되는가?]
안 됩니다. 위 예시의 $f(z) = 1/(z(z - 1))$에서 $a = 0$이고 $G = \mathbb{C} - \{1\}$이므로 $B(0, R) \subseteq G$인 것은 $R \le 1$일 때뿐입니다. 반지름 $2$의 원에서는, $|1 - 0| < 2$이고 $|0 - 0| < 2$이므로 [[integrals-over-circles|원 위의 적분]]의 (3)에 의해
$$
\begin{aligned}
\int_{\gamma_{0,2}} f &= \int_{\gamma_{0,2}} \frac{dz}{z - 1} - \int_{\gamma_{0,2}} \frac{dz}{z} \\
&= 2\pi i - 2\pi i = 0
\end{aligned}
$$
인데 $\operatorname{Res}(f, 0) = -1$입니다. 큰 원 안에 다른 고립 특이점 $1$이 들어와 그 몫이 더해졌기 때문입니다.
:::

:::check[$\operatorname{Res}(f, a)$를 알면 $f$의 원 위의 적분을 모두 알 수 있는가?]
$a$를 중심으로 하고 $B(a, R) \subseteq G$인 $R$보다 작은 반지름의 원 $\gamma_{a,r}$에서만 (1)로 압니다. 그 적분은 $2\pi i \operatorname{Res}(f, a)$이고 $r$에 따르지 않습니다. 중심이 다른 원이나 다른 특이점을 품는 원 위의 적분은 $\operatorname{Res}(f, a)$ 하나만으로는 정해지지 않을 수 있습니다. 첫째 확인 질문의 $\gamma_{0,2}$가 그런 예입니다.
:::
