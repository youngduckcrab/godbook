---
title: 리만 사상 정리
title_en: Riemann Mapping Theorem
aliases: [리만 사상, 리만 매핑 정리, Riemann map, Riemann mapping theorem, 단일연결 영역과 단위 원판]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "공집합도 평면 전체도 아닌 단일연결 영역은 모두 단위 원판과 쌍정칙이다. 한 점을 0 으로 보내고 그 점에서의 미분계수가 양의 실수인 쌍정칙 함수는 정확히 하나이다. 평면 전체는 단위 원판과 쌍정칙이 아니다."
requires: [koebe-sequence, bounded-injective-function-from-square-roots, self-maps-close-to-the-identity, schwarz-lemma, disk-automorphisms, biholomorphic-function, injective-holomorphic-function, cauchy-theorem-for-simply-connected-regions, hurwitz-theorem, rouche-theorem, number-of-zeros-in-a-disk, locally-uniform-convergence, liouville-theorem, zero-derivative-on-a-region, complex-derivative, complex-derivative-rules, complex-triangle-inequality, limit-of-sum-and-product, complex-plane-as-metric-space, open-set-in-metric-space, complex-number, complex-field, modulus-of-complex-number, elementary-biholomorphic-maps, cayley-transform, upper-half-plane, simply-connected-regions-examples]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "6.3절 Riemann mapping theorem, 6.3.1 소절 The theorem, Theorem 6.3.1 과 그 앞의 문단 (p.156), 증명 (p.157–158), Exercise 6.3.1, Remark 6.3.4, Exercise 6.3.2 (p.158), Exercise 6.3.3–6.3.5 (p.159)"
    checked: original
    note: "(1)은 Theorem 6.3.1 이다. 출처는 U 가 공집합이 아니라는 것을 p ∈ U 로 적는다. 증명의 길은 다르다. 출처는 |f′(p)| 가 가장 큰 단사 정칙함수를 몽텔 정리의 부분수열로 얻고, 그 함수가 전사가 아니면 제곱근으로 |f′(p)| 를 더 키울 수 있다는 것으로 전사임을 보인다. 이 항목은 제곱근 반복의 열의 극한을 쓰고, 전사는 항등함수에 가까운 자기사상의 어림과 루셰 정리로 보인다. 극한이 단사라는 데에 후르비츠 정리의 따름을 쓰는 것은 출처와 같다. 유일성은 출처에서 Exercise 6.3.1 이다. (2)는 Remark 6.3.4 가 말하는 'the existence of square roots on a domain U ≠ ℂ implies that U is biholomorphic to 𝔻' 이다. (3)에서 V = U 로 둔 경우는 Exercise 6.3.4(아무 두 점 z, w 에 대해 z 를 w 로 보내는 U 의 자기동형, 출처에서는 U = ℂ 도 된다)를 담는다. (5)의 첫 문장은 증명의 첫 문단(p.157)의 'by Liouville' 과 같은 근거이고, Exercise 6.3.3(ℂ 에서 ℂ 가 아닌 단일연결 영역으로 가는 정칙함수는 상수)이 이것을 넓힌 것이다. 확인 질문 '$F \\in \\operatorname{Bih}(U)$가 $F(p) = p$이고 $F'(p) > 0$이면 $F$는 무엇입니까?'는 Exercise 6.3.5 a)(서로 다른 두 점을 움직이지 않는 정칙함수 f : U → U 는 항등함수)와 닮은 물음이다. 반례 '한 점을 뺀 원판'의 집합은 Exercise 6.3.6(이 집합과 원환 영역이 쌍정칙이 아님을 보이라)에 나오는 것과 같다."
  - ref: isabelle-hol-complex-analysis
    loc: "biholomorphic_to_disc, Riemann_Mapping.thy:609–710; Riemann_mapping_theorem, Riemann_Mapping.thy:1370–1393"
    checked: original
    note: "형식 증명도 (2)처럼 정칙 제곱근이 있다는 것만 가정해 단위 원판으로의 쌍정칙 함수를 얻는다. 증명은 출처 Lebl 과 같이 미분계수가 가장 큰 함수를 부분수열의 극한으로 얻는 길이다."
  - ref: greene-kim-riemann-mapping
    loc: "1절 The Theorem's exact statement and the first steps in the proof, Theorem 1.1 (p.3)"
    checked: original
    note: "Theorem 1.1 은 모든 정칙함수가 원시함수를 갖는 연결 열린집합 U ≠ ℂ 가 단위 원판과 쌍정칙이라고 진술한다. 증명은 디리클레 문제를 푸는 길이고, 이 항목의 증명과 다르다. 출처는 첫머리(p.1)에서 몽텔의 정규족을 쓰는 증명이 교과서의 표준이 되었다고 적는다."
  - ref: qu-univalent-functions
    loc: "1.1절, Theorem 1.1.6 과 그 뒤 문단, p.7"
    checked: original
    note: "(1)과 같은 진술이다. 출처는 증명을 다른 책에 맡긴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍정칙 함수, 단위 원판 $\mathbb{D}$, 쌍정칙 자기동형의 군 $\operatorname{Bih}(\mathbb{D})$는 [[biholomorphic-function|쌍정칙 함수]], 단일연결 영역은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 정칙함수와 미분계수는 [[complex-derivative|복소 미분]], 제곱근 성질은 [[bounded-injective-function-from-square-roots|제곱근으로 얻는 유계 단사 정칙함수]], 제곱근 반복의 열은 [[koebe-sequence|제곱근 반복의 열]], $\varphi_a$는 [[disk-automorphisms|단위 원판의 쌍정칙 자기동형]], 국소적으로 고른 수렴은 [[locally-uniform-convergence|국소적으로 고른 수렴]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다.

1. (**리만 사상 정리**, Riemann mapping theorem) $U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $p \in U$라 하자. 쌍정칙 함수 $f : U \to \mathbb{D}$로서 $f(p) = 0$이고 $f'(p)$가 양의 실수인 것이 정확히 하나 있다. 이 $f$를 $U$의 점 $p$에서의 **리만 사상**(Riemann map)이라 한다.
2. (제곱근 성질만으로) (1)에서 "단일연결 영역"을 "제곱근 성질을 갖는 영역"으로 바꾸어도 (1)이 성립한다. 이때도 $f$를 $U$의 점 $p$에서의 리만 사상이라 한다. 또 $f_1 : U \to \mathbb{D}$가 단사인 정칙함수이고 $f_1(p) = 0$이며 $f_1'(p)$가 양의 실수이면, $f_1$에서 시작하는 제곱근 반복의 열은 $f$로 국소적으로 고르게 수렴한다.

아래의 (3)과 (4)에서 $U$와 $V$는 $\mathbb{C}$ 전체가 아닌 단일연결 영역이고 $p \in U$, $p' \in V$이다.

3. (두 영역 사이) 쌍정칙 함수 $F : U \to V$로서 $F(p) = p'$이고 $F'(p)$가 양의 실수인 것이 정확히 하나 있다. 특히 $U$와 $V$는 쌍정칙이다.
4. (원판으로의 모든 쌍정칙 함수) $f$가 $U$의 점 $p$에서의 리만 사상이라 하자. 함수 $h : U \to \mathbb{D}$가 쌍정칙 함수인 것은 정확히, $|\lambda| = 1$인 복소수 $\lambda$와 $a \in \mathbb{D}$가 있어 $h = \lambda(\varphi_a \circ f)$일 때이다. 이런 $(\lambda, a)$는 하나뿐이다.
5. (평면 전체는 다르다) $\mathbb{C}$에서 $\mathbb{D}$로의 정칙함수는 모두 상수함수이다. 따라서 $\mathbb{C}$는 단일연결 영역이지만 $\mathbb{D}$와 쌍정칙이 아니다.
:::

:::english
1. (**Riemann mapping theorem**) Let $U$ be a simply connected region other than all of $\mathbb{C}$ and let $p \in U$. There is exactly one biholomorphic function $f : U \to \mathbb{D}$ such that $f(p) = 0$ and $f'(p)$ is a positive real number. This $f$ is called the **Riemann map** of $U$ at the point $p$.
2. (From the square root property alone) Statement (1) remains true if "simply connected region" is replaced by "region with the square root property". In this case too $f$ is called the Riemann map of $U$ at the point $p$. Moreover, if $f_1 : U \to \mathbb{D}$ is an injective holomorphic function with $f_1(p) = 0$ and $f_1'(p)$ a positive real number, then the sequence of repeated square root steps starting at $f_1$ converges locally uniformly to $f$.

In (3) and (4) below, $U$ and $V$ are simply connected regions other than all of $\mathbb{C}$, and $p \in U$, $p' \in V$.

3. (Between two regions) There is exactly one biholomorphic function $F : U \to V$ such that $F(p) = p'$ and $F'(p)$ is a positive real number. In particular $U$ and $V$ are biholomorphic.
4. (All biholomorphic functions onto the disk) Let $f$ be the Riemann map of $U$ at the point $p$. A function $h : U \to \mathbb{D}$ is biholomorphic if and only if there are a complex number $\lambda$ with $|\lambda| = 1$ and $a \in \mathbb{D}$ such that $h = \lambda(\varphi_a \circ f)$. Such a pair $(\lambda, a)$ is unique.
5. (The whole plane is different) Every holomorphic function from $\mathbb{C}$ to $\mathbb{D}$ is constant. Hence $\mathbb{C}$ is a simply connected region but is not biholomorphic to $\mathbb{D}$.
:::

## 직관

단일연결은 도형의 성질입니다. 구멍이 없다는 것만 말할 뿐 가장자리가 매끄러운지, 크기가 얼마인지는 말하지 않습니다. 그런데 이 정리는 구멍이 없기만 하면 정칙함수의 눈에는 원판과 똑같다고 말합니다. 반평면도, 정사각형의 안쪽도, 가장자리가 아주 들쭉날쭉한 영역도 그렇습니다. 어떻게 이렇게 약한 조건에서 이렇게 센 결론이 나올까요?

조건이 하는 일은 하나뿐입니다. $0$이 되지 않는 정칙함수에 제곱근을 줍니다. 원판을 다 채우지 못한 함수가 있으면 제곱근으로 빈 곳을 가장자리로 밀 수 있고, 이것을 되풀이한 열이 [[koebe-sequence|제곱근 반복의 열]]입니다. 빠진 점은 점점 가장자리로 가고 함수열은 수렴하므로, 극한은 원판을 다 채울 것 같습니다.

"다 채울 것 같다"를 증명하려면 조심해야 합니다. 함수열의 각 항이 $w_0$을 값으로 가져도 극한은 갖지 않을 수 있기 때문입니다. 그래서 극한 $f$를 직접 봅니다. $f_n$은 반지름이 $\rho_n$인 원판을 채우므로, 그 원판 위에서 $f_n$을 거꾸로 되돌린 뒤 $f$를 쓸 수 있습니다. 이렇게 만든 함수 $\psi_n$은 원판을 자신 안으로 보내고 중심에서의 미분계수가 $1$에 가깝습니다. 그러면 $\psi_n$은 항등함수에 가깝고, 항등함수가 $w_0$을 값으로 가지므로 $\psi_n$도 $w_0$을 값으로 갖습니다. $\psi_n$의 값은 모두 $f$의 값입니다.

유일성에서 조건 $f(p) = 0$과 $f'(p) > 0$은 원판을 돌리거나 점을 옮기는 자유를 없앱니다. (4)는 그 자유가 전부라는 말입니다.

## 증명

:::idea
제곱근 반복의 열의 극한을 $f$라 하자. 후르비츠 정리로 $f$가 단사임을, 항등함수에 가까운 자기사상의 어림과 루셰 정리로 $f$가 전사임을 보인다. 유일성은 원판의 자기동형에서 나온다.
:::

:::hint
$\psi_n(w) = f(f_n^{-1}(\rho_n w))$는 $\mathbb{D}$에서 $\mathbb{D}$로의 정칙함수이다. $\psi_n'(0)$을 셈하라.
:::

:::hint
원 $|w| = r$ 위에서 $|\psi_n(w) - w| < |w - w_0|$이면 루셰 정리의 고전판을 쓸 수 있다.
:::

:::proof
단일연결 영역은 제곱근 성질을 갖는 영역이므로([[bounded-injective-function-from-square-roots|제곱근으로 얻는 유계 단사 정칙함수]]의 진술) (1)은 (2)에서 나온다. $U$가 $\mathbb{C}$ 전체가 아니고 제곱근 성질을 갖는 영역이며 $p \in U$라 하자.

**(2)의 유일성.** $f$와 $k$가 모두 조건을 만족한다고 하자. 쌍정칙 함수의 (1), (2)에 의해 $\theta = k \circ f^{-1} \in \operatorname{Bih}(\mathbb{D})$이고 $\theta(0) = k(p) = 0$이며 $\theta'(0) = k'(p)/f'(p) > 0$이다. 단위 원판의 쌍정칙 자기동형의 (5)에 의해 $\theta = \varphi_0$은 항등함수이고 $k = f$이다.

**(2)의 존재.** 제곱근으로 얻는 유계 단사 정칙함수의 (4)에 의해, 단사인 정칙함수 $f_1 : U \to \mathbb{D}$로서 $f_1(p) = 0$이고 $f_1'(p)$가 양의 실수인 것이 있다. 이런 $f_1$을 아무것이나 하나 잡고, $f_1$에서 시작하는 제곱근 반복의 열 $(f_n)$과 그 $c_n$, $\rho_n$, $c$를 쓴다. 제곱근 반복의 열의 (4)에 의해 $(f_n)$은 정칙함수 $f : U \to \mathbb{D}$로 국소적으로 고르게 수렴하고 $f(p) = 0$, $f'(p) = c > 0$이다. $f$가 전단사임을 보이면 $f$는 쌍정칙 함수이고, 유일성에 의해 모든 $f_1$에 대해 극한이 같으므로 (2)가 증명된다.

*단사.* $U$는 영역이고 모든 $f_n$이 단사이므로 [[hurwitz-theorem|정칙함수열의 후르비츠 정리]]의 (3)에 의해 $f$는 단사이거나 상수이다. $f'(p) \ne 0$이므로 상수가 아니다.

*전사.* $w_0 \in \mathbb{D}$라 하자. 자연수 $n$에 대하여, 제곱근 반복의 열의 (2)에 의해 $B(0, \rho_n) \subseteq f_n(U)$이고 $w \in \mathbb{D}$이면 $\rho_n w \in B(0, \rho_n)$이므로, $w \in \mathbb{D}$에서의 값이
$$
\psi_n(w) = f\bigl(f_n^{-1}(\rho_n w)\bigr)
$$
인 함수 $\psi_n : \mathbb{D} \to \mathbb{D}$가 정해진다. [[injective-holomorphic-function|단사인 정칙함수]]의 (2)에 의해 $f_n^{-1} : f_n(U) \to U$는 정칙함수이고 $(f_n^{-1})'(0) = 1/f_n'(p) = 1/c_n$이므로, $\psi_n$은 정칙함수이고 $\psi_n(0) = f(p) = 0$이며
$$
\psi_n'(0) = f'(p) \cdot \frac{1}{c_n} \cdot \rho_n = \frac{\rho_n c}{c_n}
$$
이다. 이것을 $d_n$으로 쓰면 $d_n$은 양의 실수이고, [[schwarz-lemma|슈바르츠 보조정리]]의 (1)에 의해 $d_n \le 1$이다. $\rho_n \to 1$이고 $c_n \to c \ne 0$이므로 [[limit-of-sum-and-product|극한의 사칙연산]]의 (3), (4)에 의해 $d_n \to 1$이다.

$r = (1 + |w_0|)/2$로 두면 $|w_0| < r < 1$이다. $d_n \to 1$이므로
$$
\frac{2(1 - d_n)}{1 - r} < r - |w_0|
$$
인 자연수 $n$이 있다. 이 $n$ 하나를 쓴다. $|w| = r$이면 [[self-maps-close-to-the-identity|항등함수에 가까운 자기사상]]의 (2)와 역삼각부등식([[complex-triangle-inequality|복소수의 삼각부등식]]의 (4))에 의해
$$
\begin{aligned}
|\psi_n(w) - w| &\le \frac{2(1 - d_n)}{1 - r} \\
&< r - |w_0| \\
&\le |w - w_0|
\end{aligned}
$$
이다. $\{w : |w| \le r\} \subseteq \mathbb{D}$이므로 $\mathbb{D}$ 위의 두 정칙함수 $w - w_0$과 $\psi_n(w) - w$에 [[rouche-theorem|루셰 정리]]의 (2)를 쓸 수 있다. 두 함수의 합은 $\psi_n(w) - w_0$이고, $|w_0| < r$이므로 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 (4)의 (i)에 의해
$$
\begin{aligned}
N(\psi_n - w_0; 0, r) &= N(w - w_0; 0, r) \\
&= 1
\end{aligned}
$$
이다. 같은 항목의 (2)의 (i)에 의해 $\psi_n(w) = w_0$인 $w \in B(0, r)$가 있다. $z = f_n^{-1}(\rho_n w)$로 두면 $z \in U$이고 $f(z) = w_0$이다.

**(3)** $f$를 $U$의 점 $p$에서의 리만 사상, $k$를 $V$의 점 $p'$에서의 리만 사상이라 하자. $F = k^{-1} \circ f$는 쌍정칙 함수이고 $F(p) = k^{-1}(0) = p'$이며, 연쇄법칙과 쌍정칙 함수의 (1)에 의해 $F'(p) = f'(p)/k'(p') > 0$이다. $G : U \to V$도 조건을 만족하면 $k \circ G : U \to \mathbb{D}$는 쌍정칙 함수이고 $p$를 $0$으로 보내며 $p$에서의 미분계수가 $k'(p')G'(p) > 0$이므로, (1)의 유일성에 의해 $k \circ G = f$이다. 따라서 $G = k^{-1} \circ f = F$이다.

**(4)** $h : U \to \mathbb{D}$가 쌍정칙 함수이면 쌍정칙 함수의 (6)에 의해 $h = \theta \circ f$인 $\theta \in \operatorname{Bih}(\mathbb{D})$가 정확히 하나 있고, 단위 원판의 쌍정칙 자기동형의 (3)에 의해 $\theta = \lambda\varphi_a$인 $(\lambda, a)$가 정확히 하나 있다. 거꾸로 $\lambda\varphi_a \in \operatorname{Bih}(\mathbb{D})$이므로 이런 꼴의 함수는 쌍정칙 함수이다.

**(5)** $h : \mathbb{C} \to \mathbb{D}$가 정칙함수이면 모든 $z$에서 $|h(z)| \le 1$이므로 [[liouville-theorem|리우빌 정리]]의 (1)에 의해 상수함수이다. 상수함수는 $\mathbb{C}$에서 단사가 아니므로 쌍정칙 함수가 아니다. $\mathbb{C}$가 단일연결 영역이라는 것은 [[simply-connected-regions-examples|단일연결 영역의 예]]의 (1)이다.
:::

## 예시와 반례

:::example[단위 원판]
$U = \mathbb{D}$이면 $p$에서의 리만 사상은 $\varphi_p$입니다. $\varphi_p(p) = 0$이고 $\varphi_p'(p) = 1/(1 - |p|^2) > 0$이기 때문입니다. $p = 0$이면 항등함수입니다.
:::

:::example[상반평면]
$U$가 [[upper-half-plane|상반평면]]이고 $p = i$이면 [[cayley-transform|케일리 변환]] $\operatorname{Cay}(z) = (z - i)/(z + i)$는 $U$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $\operatorname{Cay}(i) = 0$이지만, $i$에서의 미분계수가 $-i/2$여서 리만 사상은 아닙니다. $i$를 곱한 $i\operatorname{Cay}$는 미분계수가 $1/2$이므로 리만 사상입니다.
:::

:::example[반지름을 따라 자른 원판]
$U = \mathbb{D} - \{\iota(t) : t \in \mathbb{R},\ -1 < t \le -1/4\}$, $p = 0$이라 합시다. [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 쾨베 함수 $\mathsf{k}(z) = z/(1 - z)^2$을 씁니다. $\mathsf{k}$는 $\mathbb{D}$에서 $-1/4$ 이하인 실수를 뺀 평면으로의 쌍정칙 함수입니다. $t$가 $-1$에서 $-1/4$로 가면 $\mathsf{k}(t)$는 $-1/4$에서 $-4/25$까지 커지므로 $\mathsf{k}(U)$는 $-4/25$ 이하인 실수를 뺀 평면입니다. $25/16$을 곱하면 $-4/25$가 $-1/4$로 가므로
$$
f(z) = \mathsf{k}^{-1}\Bigl(\frac{25}{16}\,\mathsf{k}(z)\Bigr)
$$
은 $U$에서 $\mathbb{D}$로의 쌍정칙 함수입니다. $f(0) = 0$이고 $\mathsf{k}'(0) = 1$이므로 $f'(0) = 25/16$입니다. $f$는 $0$에서의 리만 사상입니다. $f_1(z) = z$에서 시작하는 제곱근 반복의 열은 $f$로 수렴하고, 미분계수 $1$, $1.25$, $1.326$(어림값), $\dots$는 $25/16 = 1.5625$로 갑니다.
:::

:::counterexample[한 점을 뺀 원판]
$U = \mathbb{D} - \{0\}$은 공집합도 $\mathbb{C}$도 아닌 영역이지만 $\mathbb{D}$와 쌍정칙이 아닙니다. [[biholomorphic-function|쌍정칙 함수]]의 (3)에 의해 $\mathbb{D}$와 쌍정칙인 열린집합은 단일연결이어야 하는데, 단일연결 영역의 예의 (4)의 (ii)에 의해 $U$는 단일연결이 아닙니다.
:::

## 확인 질문

:::check[$f'(p) > 0$이라는 조건을 빼면 $p$를 $0$으로 보내는 쌍정칙 함수 $U \to \mathbb{D}$는 몇 개입니까?]
무한히 많습니다. (4)에서 $h(p) = \lambda\varphi_a(0) = -\lambda a = 0$이려면 $a = 0$이므로, 그런 함수는 정확히 $|\lambda| = 1$인 $\lambda$에 대한 $\lambda f$입니다. 서로 원판을 돌린 것들입니다.
:::

:::check[$F \in \operatorname{Bih}(U)$가 $F(p) = p$이고 $F'(p) > 0$이면 $F$는 무엇입니까?]
$U$가 $\mathbb{C}$ 전체가 아닌 단일연결 영역이면 항등함수입니다. (3)에서 $V = U$, $p' = p$로 두면 조건을 만족하는 함수는 하나뿐이고 항등함수가 만족하기 때문입니다. $U = \mathbb{C}$에서는 $F(z) = p + 2(z - p)$도 조건을 만족합니다.
:::
