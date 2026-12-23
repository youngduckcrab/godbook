---
title: 정칙 로그와 정칙 n제곱근
title_en: Holomorphic Logarithms and Roots
aliases: [로그의 가지, 제곱근의 가지, branch of the logarithm, holomorphic square root]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "0 이 아닌 값만 갖는 정칙함수 f 에 대해 exp(L) = f 인 정칙함수 L 이 정칙 로그, g^n = f 인 정칙함수 g 가 정칙 n제곱근이다. 영역에서 정칙 로그가 있는 것은 정확히 f′/f 가 원시함수를 가질 때이다. 단일연결 영역에서는 0 이 아닌 값만 갖는 모든 정칙함수가 정칙 로그와 정칙 n제곱근을 갖는다. 0 을 도는 원을 품고 0 을 품지 않는 열린집합 위에는 z 의 정칙 로그도 정칙 제곱근도 없다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-plane-as-metric-space, open-set-in-metric-space, subspace-topology, continuous-map, subspace-and-continuity, continuity-of-complex-operations, complex-exponential-function, addition-law-of-complex-exponential, complex-exponential-is-onto, derivative-of-complex-exponential, definition-of-pi, roots-of-unity, nth-roots-of-complex-numbers, complex-derivative, complex-derivative-rules, holomorphic-derivatives-and-cauchy-estimates, zero-derivative-on-a-region, path-in-the-complex-plane, path-integral, primitive-and-path-integral, integrals-over-circles, winding-number-as-integral, principal-logarithm, no-continuous-square-root-on-circle, simply-connected-space, cauchy-theorem-for-simply-connected-regions]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.1절 The logarithm (p.91–93), Exercise 4.1.1 (p.94); 4.3절, Corollary 4.3.4 와 증명 (p.100–101), Corollary 4.3.5 와 증명 (p.101), Proposition 4.3.6 과 그 뒤의 글 (p.101–102), Exercise 4.3.9 (p.103); 2.2.3절 Exercise 2.2.20 (p.37); 5.4.1절 Exercise 5.4.7 (p.139); 10.2.2절 Example 10.2.6 (p.226), Exercise 10.2.9 (p.227)"
    checked: original
    note: "출처 Corollary 4.3.4 는 단일연결 영역 U 위의 0 이 되지 않는 정칙함수 f 에 e^φ = f 인 정칙함수 φ 가 있다는 것이고, Corollary 4.3.5 는 같은 가정에서 자연수 k 마다 g^k = f 인 정칙함수 g 가 있다는 것이며 증명은 로그를 k 로 나눈 것의 지수를 쓴다. 이 항목의 (5)와 (4)의 (i)이 이것이고, 출처의 단일연결은 호몰로지로 정한 것(Definition 4.3.1)이라 정의가 다르다. Proposition 4.3.6 은 0 이 되지 않는 모든 정칙함수가 로그를 갖는 것이 단일연결과 같은 말임을 적고, 그 뒤의 글은 제곱근의 존재도 목록에 넣을 수 있다고 말한다. 4.1절은 L 이 정칙이고 L′(z) = 1/z 이며 L(z) 가 z 의 로그 값 가운데 하나인 것을 로그의 가지라 한다(p.93). Exercise 4.1.1(p.94)은 원점에서 뻗은 반직선을 뺀 평면에 로그의 가지가 있음을 보이는 문제이고, Exercise 4.3.9(p.103)는 0 을 품지 않는 단일연결 영역에서 양의 실수 x 의 값이 x^r 인 정칙함수를 만드는 문제이다. Exercise 2.2.20(p.37)은 0 을 품지 않는 원판에서 제곱이 z 인 정칙함수가 둘 있고, 원점을 뺀 평면에는 제곱이 z 인 연속함수가 없다는 것으로, 이 항목의 (4)의 (ii)와 (7)의 (ii)의 특별한 경우이다. Exercise 5.4.7(p.139)은 z − p 의 정칙 제곱근이 있으면 p 를 한 번 도는 닫힌 경로가 없다는 것이고, (7)의 (ii)의 n = 2 인 경우에 닿아 있다. Exercise 10.2.9(p.227)는 정칙함수 f 의 영점을 뺀 곳에서 log f 의 국소적인 가지를 모든 경로를 따라 이어 갈 수 있음을 보이는 문제이다. Example 10.2.6(p.226)은 제곱근의 가지를 원점 둘레로 한 바퀴 이어 가면 부호가 바뀐다는 것으로, (7)의 (ii)의 n = 2 인 경우와 닿아 있다."
  - ref: isabelle-hol-complex-analysis
    loc: "보조정리 holomorphic_log, Riemann_Mapping.thy:556–591; 보조정리 holomorphic_sqrt, Riemann_Mapping.thy:593–607"
    checked: original
    note: "출처의 holomorphic_log 는 연결인 열린집합 S 에서 모든 정칙함수가 원시함수를 가지면 0 이 되지 않는 모든 정칙함수 f 에 f = exp ∘ g 인 정칙함수 g 가 있다는 것이고, f′/f 의 원시함수에서 g 를 얻는다. 이 항목의 (1)의 (ii)와 같은 방법이다. holomorphic_sqrt 는 로그를 반으로 나눈 것의 지수로 제곱근을 얻는다."
  - ref: beck-first-course-complex-analysis
    loc: "Logarithms and Complex Exponentials 절의 로그의 가지의 정의, source/sec_logexp.ptx:30–41; 로그의 가지의 도함수에 대한 명제와 증명, source/sec_logexp.ptx:201–231"
    checked: original
    note: "출처는 영역 G 위의 연속함수로서 exp 와의 합성이 z 인 것을 로그의 가지라 하고, 모든 가지가 미분가능하며 도함수가 1/z 임을 역함수의 미분에 관한 명제로 증명한다. 이 항목의 (2)의 (i)에서 f(z) = z 인 경우이다."
  - ref: greene-kim-riemann-mapping
    loc: "1절 The Theorem's exact statement and the first steps in the proof, Theorem 1.1 뒤의 글 (p.3–4)"
    checked: original
    note: "출처는 0 을 품지 않는 영역에서 1/z 의 원시함수 L 에 상수를 더해 exp(L(z)) = z 로 맞추고, 0 이 되지 않는 h 에서는 h′/h 의 원시함수 L 로 h·exp(−L) 의 도함수가 0 임을 보여 같은 일을 한다. (1)의 (ii)와 같은 논법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱은 [[power-of-a-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]], 1 의 $n$제곱근 전체의 집합 $\mu_n$은 [[roots-of-unity|1 의 n제곱근]]의 것이다. $\mathbb{C}$의 거리와 위상은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 정칙함수와 도함수는 [[complex-derivative|복소 미분]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 복소 원시함수는 [[primitive-and-path-integral|복소 원시함수와 경로 적분]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이다. 닫힌 경로열과 상은 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]], 집합 $\Omega$와 주 로그 $\operatorname{Log}$는 [[principal-logarithm|주 로그]]의 것이다.

아래에서 $G$는 $\mathbb{C}$의 열린집합이고, $f : G \to \mathbb{C}$는 정칙함수이며 값이 모두 $0$이 아니다. $n$은 자연수이다.

**정칙 로그와 정칙 $n$제곱근.** 정칙함수 $L : G \to \mathbb{C}$로서 모든 $z \in G$에서 $\exp(L(z)) = f(z)$인 것을 $f$의 **정칙 로그**(holomorphic logarithm)라 한다. 정칙함수 $g : G \to \mathbb{C}$로서 모든 $z \in G$에서 $g(z)^n = f(z)$인 것을 $f$의 **정칙 $n$제곱근**(holomorphic $n$th root)이라 하고, $n = 2$이면 **정칙 제곱근**이라 한다. $f$의 값이 $0$이 아니므로 $g$의 값도 모두 $0$이 아니다. 정칙 로그와 정칙 $n$제곱근은 없을 수도 있고 여럿일 수도 있다.

1. (로그와 원시함수) $z$에서의 값이 $f'(z)/f(z)$인 함수 $f'/f : G \to \mathbb{C}$는 정칙함수이다.
   - (i) $L$이 $f$의 정칙 로그이면 $L$은 $G$ 위의 $f'/f$의 복소 원시함수이다.
   - (ii) $G$가 영역이고 $H$가 $G$ 위의 $f'/f$의 복소 원시함수이면, $z$에서의 값이 $H(z) + C$인 함수가 $f$의 정칙 로그인 복소수 $C$가 있다.
   - (iii) 따라서 $G$가 영역이면, $f$의 정칙 로그가 있는 것은 정확히 $f'/f$가 $G$ 위의 복소 원시함수를 가질 때이다.
2. (연속이면 정칙이다)
   - (i) $L : G \to \mathbb{C}$가 연속이고 모든 $z \in G$에서 $\exp(L(z)) = f(z)$이면 $L$은 정칙함수이고, 따라서 $f$의 정칙 로그이다.
   - (ii) $g : G \to \mathbb{C}$가 연속이고 모든 $z \in G$에서 $g(z)^n = f(z)$이면 $g$는 정칙함수이고, 따라서 $f$의 정칙 $n$제곱근이다. 이때 모든 $z \in G$에서
     $$
     g'(z) = \frac{f'(z)}{n f(z)}\, g(z)
     $$
     이다.
3. (로그의 차) $G$가 공집합이 아닌 영역이고 $L$이 $f$의 정칙 로그라 하자. 함수 $M : G \to \mathbb{C}$가 $f$의 정칙 로그인 것은 정확히, 정수 $k$가 있어 모든 $z \in G$에서 $M(z) = L(z) + 2\pi i k$일 때이다. 이때 $k$는 하나뿐이다.
4. ($n$제곱근)
   - (i) $L$이 $f$의 정칙 로그이면 $z$에서의 값이 $\exp(L(z)/n)$인 함수는 $f$의 정칙 $n$제곱근이다.
   - (ii) $G$가 공집합이 아닌 영역이고 $g$가 $f$의 정칙 $n$제곱근이면, $f$의 정칙 $n$제곱근은 정확히 $u \in \mu_n$에 대한 $ug$이고, 모두 $n$개이다. 특히 $n = 2$이면 $g$와 $-g$ 둘이다.
5. (**단일연결 영역**) $G$가 단일연결 영역이면 $f$의 정칙 로그가 있고, 모든 자연수 $n$에서 $f$의 정칙 $n$제곱근이 있다. 특히 모든 $z \in G$에서 $g(z)^2 = f(z)$인 정칙함수 $g : G \to \mathbb{C}$가 있다.
6. (적분으로 판정) $G$가 영역이라 하자. $f$의 정칙 로그가 있는 것은 정확히, 상이 $G$의 부분집합인 모든 닫힌 경로열 $\Gamma$에서
   $$
   \int_\Gamma \frac{f'(z)}{f(z)}\,dz = 0
   $$
   일 때이다.
7. (없는 경우) $r$이 양의 실수이고 $G$가 $\{z \in \mathbb{C} : |z| = r\} \subseteq G \subseteq \mathbb{C} - \{0\}$인 열린집합이라 하자.
   - (i) 모든 $z \in G$에서 $\exp(L(z)) = z$인 연속함수 $L : G \to \mathbb{C}$는 없다.
   - (ii) $n \ge 2$이면, 모든 $z \in G$에서 $g(z)^n = z$인 연속함수 $g : G \to \mathbb{C}$는 없다.
8. (주 로그) $\Omega$ 위의 함수 $f(z) = z$의 정칙 로그는 정확히, 정수 $k$에 대하여 $z$에서의 값이 $\operatorname{Log} z + 2\pi i k$인 함수이다.
:::

:::english
Let $G$ be an open subset of $\mathbb{C}$ and $f : G \to \mathbb{C}$ a holomorphic function none of whose values is $0$. Let $n$ be a natural number.

**Holomorphic logarithms and holomorphic $n$th roots.** A holomorphic function $L : G \to \mathbb{C}$ with $\exp(L(z)) = f(z)$ for all $z \in G$ is called a **holomorphic logarithm** of $f$. A holomorphic function $g : G \to \mathbb{C}$ with $g(z)^n = f(z)$ for all $z \in G$ is called a **holomorphic $n$th root** of $f$, and a **holomorphic square root** if $n = 2$. Since the values of $f$ are not $0$, neither are those of $g$. There may be no holomorphic logarithm or $n$th root, and there may be several.

1. (Logarithms and primitives) The function $f'/f : G \to \mathbb{C}$ whose value at $z$ is $f'(z)/f(z)$ is holomorphic.
   - (i) If $L$ is a holomorphic logarithm of $f$, then $L$ is a complex primitive of $f'/f$ on $G$.
   - (ii) If $G$ is a region and $H$ is a complex primitive of $f'/f$ on $G$, there is a complex number $C$ such that the function whose value at $z$ is $H(z) + C$ is a holomorphic logarithm of $f$.
   - (iii) Hence, if $G$ is a region, $f$ has a holomorphic logarithm if and only if $f'/f$ has a complex primitive on $G$.
2. (Continuous implies holomorphic)
   - (i) If $L : G \to \mathbb{C}$ is continuous and $\exp(L(z)) = f(z)$ for all $z \in G$, then $L$ is holomorphic, and so it is a holomorphic logarithm of $f$.
   - (ii) If $g : G \to \mathbb{C}$ is continuous and $g(z)^n = f(z)$ for all $z \in G$, then $g$ is holomorphic, and so it is a holomorphic $n$th root of $f$. In this case, for all $z \in G$,
     $$
     g'(z) = \frac{f'(z)}{n f(z)}\, g(z).
     $$
3. (Differences of logarithms) Let $G$ be a nonempty region and $L$ a holomorphic logarithm of $f$. A function $M : G \to \mathbb{C}$ is a holomorphic logarithm of $f$ if and only if there is an integer $k$ with $M(z) = L(z) + 2\pi i k$ for all $z \in G$. This $k$ is unique.
4. ($n$th roots)
   - (i) If $L$ is a holomorphic logarithm of $f$, then the function whose value at $z$ is $\exp(L(z)/n)$ is a holomorphic $n$th root of $f$.
   - (ii) If $G$ is a nonempty region and $g$ is a holomorphic $n$th root of $f$, then the holomorphic $n$th roots of $f$ are exactly the functions $ug$ with $u \in \mu_n$, and there are $n$ of them. In particular, for $n = 2$ they are the two functions $g$ and $-g$.
5. (**Simply connected regions**) If $G$ is a simply connected region, then $f$ has a holomorphic logarithm, and it has a holomorphic $n$th root for every natural number $n$. In particular there is a holomorphic function $g : G \to \mathbb{C}$ with $g(z)^2 = f(z)$ for all $z \in G$.
6. (A criterion by integrals) Let $G$ be a region. Then $f$ has a holomorphic logarithm if and only if
   $$
   \int_\Gamma \frac{f'(z)}{f(z)}\,dz = 0
   $$
   for every closed chain of paths $\Gamma$ whose image is a subset of $G$.
7. (Nonexistence) Let $r$ be a positive real number and $G$ an open set with $\{z \in \mathbb{C} : |z| = r\} \subseteq G \subseteq \mathbb{C} - \{0\}$.
   - (i) There is no continuous function $L : G \to \mathbb{C}$ with $\exp(L(z)) = z$ for all $z \in G$.
   - (ii) If $n \ge 2$, there is no continuous function $g : G \to \mathbb{C}$ with $g(z)^n = z$ for all $z \in G$.
8. (The principal logarithm) The holomorphic logarithms of the function $f(z) = z$ on $\Omega$ are exactly the functions whose value at $z$ is $\operatorname{Log} z + 2\pi i k$, where $k$ is an integer.
:::

## 직관

$0$이 아닌 복소수 하나에는 로그가 끝없이 많고 $n$제곱근이 $n$개 있습니다([[nth-roots-of-complex-numbers|복소수의 n제곱근]]). 점마다 하나씩 고르는 것은 어렵지 않지만, 고른 값들이 연속으로 이어지게 하는 것은 다른 문제입니다. 이 항목은 언제 그렇게 할 수 있는지를 답합니다.

시곗바늘로 생각해 보세요. $f(z)$의 방향을 가리키는 바늘이 있고, $z$가 $G$ 안을 돌아다니면 바늘도 돕니다. 정칙 로그의 허수부는 바늘이 지금까지 돈 각을 이어서 적는 기록입니다. $z$가 닫힌 길을 따라 제자리로 돌아왔을 때 바늘이 한 바퀴 돌아 있으면, 같은 $z$에 두 기록이 생겨 버립니다. 정칙 로그가 있다는 것은 어떤 닫힌 길로도 바늘이 알짜로 돌지 않는다는 것입니다. (6)이 이것을 적분으로 말합니다.

$n$제곱근은 각을 $n$으로 나누어 적으므로 조금 너그럽습니다. 바늘이 $n$의 배수만큼 돌았으면 나눈 기록은 제자리로 옵니다. 그래서 로그가 없어도 제곱근은 있을 수 있습니다.

$G$가 단일연결이면 닫힌 길을 한 점으로 줄일 수 있으므로 바늘이 알짜로 돌 일이 없습니다. 이때 로그와 모든 $n$제곱근이 있다는 것이 (5)입니다.

## 증명

:::idea
로그가 있다면 그 도함수는 $f'/f$여야 합니다. 그러니 거꾸로 $f'/f$의 원시함수 $H$를 구해 로그의 후보로 삼습니다. $f \exp(-H)$의 도함수가 $0$이므로 $f$는 $\exp(H)$의 상수배이고, 상수를 지수함수 안으로 넣으면 로그가 됩니다. 단일연결 영역에서는 원시함수가 늘 있으므로 (5)가 나옵니다.

(2)는 $P(w) = \exp(w)$나 $P(w) = w^n$에 대해 "$P \circ g$가 정칙이고 $g$가 연속이면 $g$도 정칙이다"를 보이는 것이고, $P$의 도함수가 $g$의 값에서 $0$이 아니라는 것을 씁니다.
:::

:::hint
(1)의 (ii)에서 $z$를 $f(z)\exp(-H(z))$로 보내는 함수의 도함수를 계산하세요.
:::

:::hint
(4)의 (ii)에서 두 $n$제곱근의 몫을 $n$제곱하면 $1$입니다. (2)의 도함수 식으로 몫의 도함수를 계산하세요.
:::

:::hint
(7)의 (ii)에서는 $1/z = n g'(z)/g(z)$입니다. 원을 따라 양쪽을 적분하세요. 오른쪽은 경로 $g \circ \gamma_{0,r}$을 따른 적분으로 바뀝니다.
:::

:::proof
**(1)의 증명.** [[holomorphic-derivatives-and-cauchy-estimates|정칙함수의 고계 도함수와 코시 부등식]]의 (1)에 의해 $f'$은 정칙함수이고, $f$의 값이 $0$이 아니므로 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $f'/f$는 정칙함수이다.

(i) $\exp \circ L = f$의 양쪽을 미분하면, [[complex-derivative-rules|복소 미분의 법칙]]의 (5)와 [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1)에 의해 모든 $z \in G$에서 $f'(z) = \exp(L(z)) L'(z) = f(z) L'(z)$이다. 따라서 $L'(z) = f'(z)/f(z)$이다.

(ii) $z$에서의 값이 $q(z) = f(z)\exp(-H(z))$인 함수 $q : G \to \mathbb{C}$는 정칙함수이고, 곱의 법칙과 연쇄법칙에 의해 모든 $z \in G$에서
$$
\begin{aligned}
q'(z) &= f'(z)\exp(-H(z)) \\
&\quad - f(z) H'(z) \exp(-H(z)) \\
&= 0
\end{aligned}
$$
이다. $G$가 영역이므로 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (3)에 의해 $q$는 상수이다. $G = \emptyset$이면 어떤 $C$여도 된다. $G \ne \emptyset$이면 $q$의 값을 $c$라 하자. $f$의 값과 $\exp$의 값이 $0$이 아니므로 $c \ne 0$이고, [[complex-exponential-is-onto|복소 지수함수의 상]]의 (1)에 의해 $\exp(C) = c$인 복소수 $C$가 있다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1), (2)에 의해 모든 $z \in G$에서 $f(z) = c\exp(H(z)) = \exp(H(z) + C)$이다. $z$에서의 값이 $H(z) + C$인 함수는 정칙함수이므로 $f$의 정칙 로그이다.

(iii) (i)과 (ii)에서 나온다.

**(2)의 증명.** 두 경우에 함께 쓸 다음을 먼저 보인다.

(가) $P : \mathbb{C} \to \mathbb{C}$가 정함수이고 $g : G \to \mathbb{C}$가 연속이며, 모든 $z \in G$에서 $P(g(z)) = f(z)$이고 $P'(g(z)) \ne 0$이라 하자. 그러면 $g$는 정칙함수이고 모든 $z \in G$에서 $P'(g(z)) g'(z) = f'(z)$이다.

$z_0 \in G$라 하고 $w_0 = g(z_0)$이라 하자. [[complex-derivative|복소 미분]]의 (2)의 (ii)에 의해, $\varphi(w_0) = P'(w_0)$이고 모든 복소수 $w$에서 $P(w) - P(w_0) = \varphi(w)(w - w_0)$이며 $w_0$에서 연속인 함수 $\varphi : \mathbb{C} \to \mathbb{C}$가 있다. $w \ne w_0$에서 $\varphi(w) = (P(w) - P(w_0))/(w - w_0)$이므로, [[continuity-of-complex-operations|복소수 연산의 연속]]의 (3), (4)에 의해 $\varphi$를 열린집합 $\mathbb{C} - \{w_0\}$으로 제한한 것은 연속이고, [[subspace-and-continuity|부분공간 위상과 연속]]의 (4)에 의해 $\varphi$는 $w_0$이 아닌 점에서도 연속이다. 곧 $\varphi$는 연속함수이다. 같은 방법으로, $\chi(z_0) = f'(z_0)$이고 모든 $z \in G$에서 $f(z) - f(z_0) = \chi(z)(z - z_0)$인 연속함수 $\chi : G \to \mathbb{C}$가 있다.

$\psi = \varphi \circ g : G \to \mathbb{C}$는 연속이고 $\psi(z_0) = P'(w_0) \ne 0$이다. 모든 $z \in G$에서
$$
\begin{aligned}
\chi(z)(z - z_0) &= P(g(z)) - P(g(z_0)) \\
&= \psi(z)\bigl(g(z) - g(z_0)\bigr)
\end{aligned}
$$
이다. $U = \{z \in G : \psi(z) \ne 0\}$은 연속함수에 의한 열린집합 $\mathbb{C} - \{0\}$의 역상이므로 열린집합이고 $z_0 \in U$이다. $U$의 모든 점 $z$에서 $g(z) - g(z_0) = \frac{\chi(z)}{\psi(z)}(z - z_0)$이고, $z$에서의 값이 $\chi(z)/\psi(z)$인 함수 $U \to \mathbb{C}$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 (4)의 (ii)에 의해 연속이다. 따라서 [[complex-derivative|복소 미분]]의 (2)의 (i)에 의해 $g|_U$는 $z_0$에서 복소 미분가능하고, 그 항목의 (4)의 (i)에 의해 $g$도 그렇다. 미분계수는 $\chi(z_0)/\psi(z_0) = f'(z_0)/P'(g(z_0))$이다. $z_0$은 $G$의 아무 점이었으므로 (가)가 성립한다.

(i) $P = \exp$로 두면 $P'(L(z)) = \exp(L(z)) = f(z) \ne 0$이므로 (가)에 의해 $L$은 정칙함수이다.

(ii) $P(w) = w^n$으로 두면 [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (i)에 의해 $P'(w) = n w^{n-1}$이다. $g(z)^n = f(z) \ne 0$이므로 $g(z) \ne 0$이고 $P'(g(z)) = n g(z)^{n-1} \ne 0$이다. (가)에 의해 $g$는 정칙함수이고 $n g(z)^{n-1} g'(z) = f'(z)$이다. 양쪽에 $g(z)$를 곱하면 $n f(z) g'(z) = f'(z) g(z)$이고, 이것을 $n f(z)$로 나누면 구하는 식이다.

**(3)의 증명.** $M$이 $f$의 정칙 로그이면 (1)의 (i)에 의해 $L$과 $M$은 모두 $f'/f$의 원시함수이므로, [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (5)의 (ii)에 의해 $M = L + C$인 복소수 $C$가 있다. $z \in G$를 하나 잡으면 $\exp(L(z)) = f(z) = \exp(L(z) + C)$이므로 [[complex-exponential-is-onto|복소 지수함수의 상]]의 (3)에 의해 $C = 2\pi i k$인 정수 $k$가 있다. $2\pi i \ne 0$이므로 $k$는 하나뿐이다. 거꾸로 $M = L + 2\pi i k$이면 $M$은 정칙함수이고 같은 (3)에 의해 $\exp(M(z)) = \exp(L(z)) = f(z)$이다.

**(4)의 증명.** (i) $z$에서의 값이 $\exp(L(z)/n)$인 함수는 연쇄법칙에 의해 정칙함수이고, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (3)에 의해 $\exp(L(z)/n)^n = \exp(L(z)) = f(z)$이다.

(ii) $u \in \mu_n$이면 $ug$는 정칙함수이고 $(u g(z))^n = u^n g(z)^n = f(z)$이다. 거꾸로 $h$가 $f$의 정칙 $n$제곱근이라 하자. $g$의 값이 $0$이 아니므로 $q = h/g$는 정칙함수이고, (2)의 (ii)의 식을 $g$와 $h$에 쓰면 모든 $z \in G$에서
$$
\begin{aligned}
&h'(z) g(z) - h(z) g'(z) \\
&\quad = \frac{f'(z)}{n f(z)}\bigl(h(z) g(z) - h(z) g(z)\bigr) \\
&\quad = 0
\end{aligned}
$$
이다. 따라서 [[complex-derivative-rules|복소 미분의 법칙]]의 (3)의 (iii)에 의해 $q' = 0$이고, $G$가 영역이므로 $q$는 상수이다. 그 값을 $u$라 하면 $G \ne \emptyset$이므로 한 점 $z$에서 $u^n = h(z)^n / g(z)^n = 1$이고 $u \in \mu_n$이며 $h = ug$이다. $u \ne u'$이면 $g$의 값이 $0$이 아니고 $G \ne \emptyset$이므로 $ug \ne u'g$이다. [[roots-of-unity|1 의 n제곱근]]의 (1)에 의해 $|\mu_n| = n$이므로 모두 $n$개이고, $n = 2$이면 그 항목의 (5)에 의해 $\mu_2 = \{1, -1\}$이다.

**(5)의 증명.** $f'/f$는 (1)에 의해 정칙함수이므로 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 (1)에 의해 $G$ 위의 원시함수를 갖는다. $G$는 영역이므로 (1)의 (ii)에 의해 $f$의 정칙 로그가 있고, (4)의 (i)에 의해 모든 자연수 $n$에서 정칙 $n$제곱근이 있다.

**(6)의 증명.** (1)의 (iii)과, 정칙함수 $f'/f$에 쓴 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 (4)에서 나온다.

**(7)의 증명.** $f(z) = z$로 두면 $f$는 $G$ 위의 값이 $0$이 아닌 정칙함수이고 $f'(z)/f(z) = 1/z$이다.

(i) 그런 $L$이 있다면 (2)의 (i)에 의해 $L$은 $f$의 정칙 로그이고, (1)의 (i)에 의해 $1/z$의 $G$ 위의 원시함수이다. 이것은 [[integrals-over-circles|원 경로 위의 적분]]의 (6)에 어긋난다($a = w = 0$으로 둔다).

(ii) 그런 $g$가 있다면 (2)의 (ii)에 의해 $g$는 정칙함수이고 모든 $z \in G$에서 $\frac{1}{z} = n\,\frac{g'(z)}{g(z)}$이다. $\gamma = \gamma_{0,r}$이라 하고 $\delta = g \circ \gamma : [0, 2\pi] \to \mathbb{C}$라 하자. $g'$은 연속이므로 [[primitive-and-path-integral|복소 원시함수와 경로 적분]]의 (1)에 의해 $\delta$는 $\delta'(t) = g'(\gamma(t))\gamma'(t)$인 C¹ 경로이고, $\gamma$가 닫힌 경로이므로 $\delta$도 닫힌 경로이며, $0$은 그 상에 들지 않는다. 따라서
$$
\begin{aligned}
2\pi i &= \int_\gamma \frac{1}{z}\,dz \\
&= n \int_0^{2\pi} \frac{g'(\gamma(t))\,\gamma'(t)}{g(\gamma(t))}\,dt \\
&= n \int_\delta \frac{1}{w}\,dw
\end{aligned}
$$
이다. 첫째 등호는 [[integrals-over-circles|원 경로 위의 적분]]의 (1)이다. [[winding-number-as-integral|감는 수와 경로 적분]]의 (1)에 의해 $\int_\delta \frac{1}{w}\,dw = 2\pi i m$인 정수 $m$이 있으므로 $1 = nm$이다. 이것은 $n \ge 2$인 것과 어긋난다.

**(8)의 증명.** [[principal-logarithm|주 로그]]의 (1)의 (iii)과 (2), (3)에 의해 $\Omega$는 공집합이 아닌 영역이고 $\operatorname{Log}$는 $\Omega$ 위의 정칙함수로서 $\exp(\operatorname{Log} z) = z$이다. 곧 $\operatorname{Log}$는 $f(z) = z$의 정칙 로그이고, 나머지는 (3)이다.
:::

## 예시와 반례

:::example[이차식의 제곱근]
$f(z) = 1 - z^2$은 열린 원판 $\{z : |z| < 1\}$에서 $0$이 되지 않습니다. 원판은 단일연결이므로([[simply-connected-space|단일연결 공간]]의 (4)의 (iii)) (5)에 의해 $g(z)^2 = 1 - z^2$인 정칙함수 $g$가 있고, (4)의 (ii)에 의해 그런 함수는 $g$와 $-g$ 둘뿐입니다. $g(0)^2 = 1$이므로 $g(0) = 1$인 것이 정확히 하나 있습니다. (2)의 (ii)의 식에 의해 $g'(z) = \frac{-2z}{2(1 - z^2)}\,g(z)$이고, 이것은 $-z/g(z)$와 같습니다.
:::

:::counterexample[제곱근은 있지만 로그는 없는 함수]
$G = \mathbb{C} - \{0\}$에서 $f(z) = z^2$은 정칙 제곱근 $z$를 갖습니다. 그러나 정칙 로그는 없습니다. $f'(z)/f(z) = 2/z$이고 원 경로 $\gamma_{0,1}$을 따른 적분이 $4\pi i \ne 0$이므로 (6)에 어긋납니다. $f(z)$를 가리키는 바늘은 원을 한 번 도는 동안 두 바퀴 돌고, 두 바퀴는 각을 반으로 나눈 기록에는 문제가 되지 않습니다. (4)의 (i)의 역은 $n$ 하나만 보아서는 성립하지 않습니다.
:::

:::counterexample[연결이 아닌 열린집합에서의 로그의 차]
$G$가 만나지 않는 두 원판 $D_1$, $D_2$의 합집합이고 $f(z) = 1$이라 합시다. $L = 0$은 $f$의 정칙 로그입니다. $D_1$에서 $0$, $D_2$에서 $2\pi i$인 함수 $M$도 정칙 로그이지만, $M - L$은 상수가 아닙니다. (3)에서 $G$가 연결이라는 가정이 필요합니다. 같은 이유로 $f$의 정칙 제곱근도 $D_1$과 $D_2$에서 $1$과 $-1$을 따로 고른 네 개가 있습니다.
:::

## 확인 질문

:::check[f 가 0 이 되는 점이 있으면 왜 정칙 로그를 말하지 않나요?]
$\exp$의 값은 $0$이 되지 않으므로 $f(z_0) = 0$이면 $\exp(L(z_0)) = f(z_0)$인 $L$이 있을 수 없습니다. $n$제곱근은 사정이 다릅니다. $\mathbb{C}$에서 $f(z) = z^2$은 $0$이 되는 점이 있지만 제곱하면 $f$가 되는 정칙함수 $z$가 있습니다. 이 항목은 $0$이 되지 않는 함수만 다룹니다.
:::

:::check[단일연결이 아닌 영역에서 (5)가 깨지는 함수를 하나 드세요.]
$G = \mathbb{C} - \{0\}$과 $f(z) = z$입니다. (7)에 의해 $f$의 정칙 로그도, $n \ge 2$인 정칙 $n$제곱근도 없습니다. $n = 1$이면 $f$ 자신이 정칙 $1$제곱근입니다. $r = 1$이고 $\mathbb{C} - \{0\}$인 이 경우는 [[no-continuous-square-root-on-circle|원 위의 연속 제곱근은 없다]]의 (4)에서도 나옵니다.
:::

:::check[점마다 로그 값을 하나씩 골라 함수를 만들면 정칙 로그인가요?]
그렇지 않습니다. 예를 들어 $G = \mathbb{C}$, $f(z) = 1$에서 $\operatorname{Re} z \ge 0$이면 $0$, 아니면 $2\pi i$로 고른 함수 $L$은 모든 점에서 $\exp(L(z)) = 1$이지만 연속이 아닙니다. (2)는 연속이기만 하면 정칙이 된다고 말합니다. 고른 값들이 연속으로 이어지는지가 문제의 전부입니다.
:::
