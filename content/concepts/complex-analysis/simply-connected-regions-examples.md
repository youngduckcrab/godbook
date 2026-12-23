---
title: 단일연결 영역의 예
title_en: Examples of Simply Connected Regions
aliases: [단일연결인 열린집합과 아닌 열린집합, simply connected and non-simply connected regions]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "별 모양 열린집합과 볼록한 열린집합, 단일연결 영역의 단사인 정칙함수에 의한 상은 단일연결 영역이다. 원 하나가 드는데 그 안쪽의 점이 빠진 열린집합은 단일연결이 아니다. 교집합이 공집합이 아니고 연결인 두 단일연결 영역의 합집합은 단일연결 영역이고, 교집합이 연결이 아니면 그렇지 않을 수 있다."
requires: [complex-number, complex-field, complex-conjugate, complex-plane-as-metric-space, open-set-in-metric-space, modulus-of-complex-number, subspace-topology, connected-space, open-connected-sets-are-path-connected, fundamental-group-of-convex-sets, simply-connected-space, van-kampen-consequences, complex-derivative, zero-derivative-on-a-region, star-shaped-open-set, integrals-over-circles, complex-exponential-function, addition-law-of-complex-exponential, derivative-of-complex-exponential, exponential-function, natural-logarithm, definition-of-pi, principal-logarithm, right-half-plane, upper-half-plane, annulus, cauchy-theorem-for-simply-connected-regions, biholomorphic-function, elementary-biholomorphic-maps]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.3절 Simply connected domains, Definition 4.3.1 뒤의 글, Exercise 4.3.1, Exercise 4.3.2 (p.99), Exercise 4.3.4, Exercise 4.3.6, Exercise 4.3.7, Exercise 4.3.8 (p.103); 4.5.2절 The real definition of simply connected, Example 4.5.11, Exercise 4.5.5, Exercise 4.5.6 (p.113); 6.3.2절, Exercise 6.3.10 (p.160); 1.2절, 그림 1.4 를 설명하는 글 (p.18); 3.2절, Exercise 3.2.19 (p.68); 2.2.3절, Exercise 2.2.17 (p.37); 10.2절, Exercise 10.2.14 (p.230)"
    checked: original
    note: "출처 4.3절의 단일연결은 감는 수로 정한 것이고 이 항목의 정의와 다르다. 호모토피로 정한 것은 4.5.2절에 있다. 출처는 ℂ, 단위 원판, 상반평면을 단일연결인 예로, 원점을 뺀 평면을 아닌 예로 든다(p.99). (1)의 별 모양은 Exercise 4.3.1 의 a)와 Exercise 4.5.5, (2)와 닿는 것은 Exercise 4.3.2 와 Exercise 4.5.6, (4)는 Exercise 4.3.4 이다. (5)의 (i)은 Exercise 4.3.6 이고, (5)의 (ii)와 (iii)은 합집합도 교집합도 단일연결 영역이 아닌 두 단일연결 영역을 찾으라는 Exercise 4.3.8 의 답이 된다. Exercise 4.3.7 은 평면에서 두 단일연결 영역의 교집합이 공집합이 아니고 연결이면 단일연결 영역이라는 것이고 이 항목에는 싣지 않았다. Exercise 6.3.10 은 0 이하인 실수를 뺀 평면이 단일연결임을 호모토피를 적어 보이는 문제이다. 1.2절의 글은 지수함수가 세로 띠를 고리로, 가로 띠를 부채꼴로 보낸다고 설명하고, 예시 '지수함수의 상' 과 겹친다. Exercise 3.2.19 는 (5)의 (i)의 두 집합이 별 모양일 때 합집합에서 코시 정리를 보이는 문제이다. (4)의 (iii)의 집합은 Exercise 2.2.17 과 Exercise 10.2.14 에 나온다. 앞의 것은 z + 1/z 이 이 집합과 원점을 뺀 단위 원판이 쌍정칙임을 보인다는 것이고, 뒤의 것은 이 집합의 보편 피복을 구하라는 것이다."
  - ref: beck-first-course-complex-analysis
    loc: "Antiderivatives Again 절의 단일연결의 정의와 Example ex_simplyconn, source/sec_antiderivagain.ptx:56–83; Corollary cor_simplyconnectedprimitive 뒤의 글, 같은 파일:107–122"
    checked: original
    note: "출처의 예는 원판과 ℂ 에서 0 이하인 실수를 뺀 영역을 단일연결인 것으로, ℂ 에서 0 을 뺀 영역을 아닌 것으로 든다. 0 이하인 실수를 뺀 영역에는 닫힌 경로를 몇 개 그려 확인해 보라고 하고, 아닌 쪽은 단위원이 한 점으로 줄어들지 않는다고 적는다. 107–122행의 글은 1/z 에 원시함수가 없다는 것에서 ℂ 에서 0 을 뺀 영역이 단일연결이 아니라는 것을 얻는다. 이 항목은 원 위의 적분으로 (4)를 보이고, 0 을 뺀 영역은 그 특별한 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
복소수와 $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 거리와 위상, 열린 공 $B(a, r)$은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 열린집합은 [[open-set-in-metric-space]]의 것이며, $\mathbb{C}$의 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 정칙함수는 [[complex-derivative|복소 미분]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 단일연결 영역(공집합도 단일연결 영역이다)은 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 것이고, 별 모양 열린집합은 [[star-shaped-open-set]]의 것이다. 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi|원주율]], $\mathbb{C}$에서 $0$ 이하인 실수를 뺀 집합 $\Omega$는 [[principal-logarithm|주 로그]], 상반평면 $\mathfrak{H}$는 [[upper-half-plane|상반평면]], 오른쪽 반평면 $\mathbb{H}_0$은 [[right-half-plane|오른쪽 반평면]], 원환 영역 $\operatorname{ann}(a; R_1, R_2)$는 [[annulus|원환 영역]]의 것이다. 띠 $\operatorname{Strip}(\alpha, \beta)$와 부채꼴 $\operatorname{Sect}(\alpha, \beta)$는 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 것이다.

1. (**별 모양과 볼록**) 별 모양 열린집합은 단일연결 영역이다. $\mathbb{C}$의 열린집합 $G$가 모든 $z$, $w \in G$와 $0 \le t \le 1$인 모든 실수 $t$에서 $(1 - t)z + tw \in G$를 만족하면 $G$는 단일연결 영역이다. 특히 $\mathbb{C}$, 모든 열린 공 $B(a, r)$, $\Omega$, $\mathfrak{H}$, $\mathbb{H}_0$과, $\alpha < \beta$인 모든 실수 $\alpha$, $\beta$에 대한 $\operatorname{Strip}(\alpha, \beta)$는 단일연결 영역이다.
2. (**단사인 정칙함수의 상**) $G$가 단일연결 영역이고 $f : G \to \mathbb{C}$가 단사인 정칙함수이면 $f(G)$는 단일연결 영역이다. 특히 $\alpha$, $\beta$가 $0 < \beta - \alpha \le 2\pi$인 실수일 때 다음 집합은 단일연결 영역이다.
   - (i) $\operatorname{Sect}(\alpha, \beta)$.
   - (ii) $0 < R_1 < R_2$인 실수 $R_1$, $R_2$에 대하여, $\operatorname{Sect}(\alpha, \beta)$의 점 $z$ 가운데 $R_1 < |z| < R_2$인 것 전체의 집합.
3. (**별 모양이 아닌 단일연결 영역**) $\{z \in \mathbb{C} : 1 < |z| < 2,\ 0 < \operatorname{Im} z\}$는 단일연결 영역이고 별 모양 열린집합이 아니다.
4. (**원 안쪽에 빠진 점이 있으면 단일연결이 아니다**) $G$가 $\mathbb{C}$의 열린집합이고, 복소수 $a$와 양의 실수 $r$에 대하여 $\{z \in \mathbb{C} : |z - a| = r\} \subseteq G$라 하자. $|b - a| < r$이고 $b \notin G$인 복소수 $b$가 있으면 $G$는 단일연결 영역이 아니다. 특히 다음 집합은 단일연결 영역이 아니다.
   - (i) $0 \le R_1 < R_2$인 실수 $R_1$, $R_2$와 복소수 $a$에 대한 원환 영역 $\operatorname{ann}(a; R_1, R_2)$와 $\{z \in \mathbb{C} : R_1 < |z - a|\}$.
   - (ii) $\mathbb{C}$의 공집합이 아닌 열린집합 $G$와 그 점 $p$에 대한 $G - \{p\}$. 특히 $\mathbb{C} - \{p\}$.
   - (iii) $\mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$.
5. (**합집합과 교집합**) $U$, $V$가 단일연결 영역이라 하자.
   - (i) $U \cap V$가 공집합이 아니고 $\mathbb{C}$의 연결 부분집합이면 $U \cup V$는 단일연결 영역이다.
   - (ii) $U \cap V$가 공집합이 아니어도 연결이 아니면 $U \cup V$가 단일연결 영역이 아닐 수 있다. $U = \Omega$와 $V = \{-z : z \in \Omega\}$는 단일연결 영역이고 $U \cup V = \mathbb{C} - \{0\}$이다.
   - (iii) $U \cap V$는 단일연결 영역이 아닐 수 있다. (ii)의 $U$, $V$에서 $U \cap V = \{z \in \mathbb{C} : \operatorname{Im} z \ne 0\}$은 공집합이 아니고 $\mathbb{C}$의 연결 부분집합이 아니다.
:::

:::english
Subsets of $\mathbb{C}$ carry the subspace topology, and the empty set is also a simply connected region. $\Omega$ is $\mathbb{C}$ with the real numbers $\le 0$ removed, $\mathfrak{H}$ is the upper half-plane and $\mathbb{H}_0$ is the right half-plane. $\operatorname{Strip}(\alpha, \beta)$ and $\operatorname{Sect}(\alpha, \beta)$ are the strip and the sector.

1. (**Star-shaped and convex sets**) A star-shaped open set is a simply connected region. If an open subset $G$ of $\mathbb{C}$ satisfies $(1 - t)z + tw \in G$ for all $z, w \in G$ and all real $t$ with $0 \le t \le 1$, then $G$ is a simply connected region. In particular $\mathbb{C}$, every open ball $B(a, r)$, $\Omega$, $\mathfrak{H}$, $\mathbb{H}_0$, and $\operatorname{Strip}(\alpha, \beta)$ for all real $\alpha < \beta$ are simply connected regions.
2. (**Images under injective holomorphic functions**) If $G$ is a simply connected region and $f : G \to \mathbb{C}$ is an injective holomorphic function, then $f(G)$ is a simply connected region. In particular, for real numbers $\alpha$, $\beta$ with $0 < \beta - \alpha \le 2\pi$ the following sets are simply connected regions.
   - (i) $\operatorname{Sect}(\alpha, \beta)$.
   - (ii) For real numbers $0 < R_1 < R_2$, the set of all points $z$ of $\operatorname{Sect}(\alpha, \beta)$ with $R_1 < |z| < R_2$.
3. (**A simply connected region that is not star-shaped**) $\{z \in \mathbb{C} : 1 < |z| < 2,\ 0 < \operatorname{Im} z\}$ is a simply connected region and is not a star-shaped open set.
4. (**A missing point inside a circle prevents simple connectedness**) Let $G$ be an open subset of $\mathbb{C}$ and suppose $\{z \in \mathbb{C} : |z - a| = r\} \subseteq G$ for a complex number $a$ and a positive real number $r$. If there is a complex number $b$ with $|b - a| < r$ and $b \notin G$, then $G$ is not a simply connected region. In particular the following sets are not simply connected regions.
   - (i) The annulus $\operatorname{ann}(a; R_1, R_2)$ and $\{z \in \mathbb{C} : R_1 < |z - a|\}$, for real numbers $0 \le R_1 < R_2$ and a complex number $a$.
   - (ii) $G - \{p\}$ for a nonempty open subset $G$ of $\mathbb{C}$ and a point $p$ of $G$. In particular $\mathbb{C} - \{p\}$.
   - (iii) $\mathbb{C} - \{\iota(t) : t \in \mathbb{R},\ -2 \le t \le 2\}$.
5. (**Unions and intersections**) Let $U$ and $V$ be simply connected regions.
   - (i) If $U \cap V$ is nonempty and a connected subset of $\mathbb{C}$, then $U \cup V$ is a simply connected region.
   - (ii) If $U \cap V$ is nonempty but not connected, $U \cup V$ may fail to be a simply connected region: $U = \Omega$ and $V = \{-z : z \in \Omega\}$ are simply connected regions and $U \cup V = \mathbb{C} - \{0\}$.
   - (iii) $U \cap V$ may fail to be a simply connected region: for the $U$, $V$ of (ii), $U \cap V = \{z \in \mathbb{C} : \operatorname{Im} z \ne 0\}$ is nonempty and is not a connected subset of $\mathbb{C}$.
:::

## 직관

단일연결 영역은 한 덩어리이면서 구멍이 없는 열린집합입니다. 이 항목은 그림으로 보이는 것을 확인하는 방법을 모읍니다.

단일연결임을 보이는 길은 셋입니다. 첫째, 한 점에서 모든 점이 똑바로 보이면 됩니다. 둘째, 이미 아는 단일연결 영역을 단사인 정칙함수로 휘어 놓은 것이면 됩니다. 구멍은 휘어도 생기지 않습니다. 셋째, 단일연결인 조각 둘을 한 덩어리로 겹치게 이어 붙이면 됩니다. 겹치는 곳이 두 덩어리이면 둥글게 이어 붙인 것일 수 있고, 그러면 가운데에 구멍이 생깁니다.

단일연결이 아님을 보이는 데에는 코시 정리를 거꾸로 씁니다. 원 안쪽에 빠진 점 $b$가 있으면 $1/(z - b)$는 $G$ 위의 정칙함수인데 그 원을 따른 적분이 $0$이 아닙니다. 단일연결이라면 이런 함수가 있을 수 없습니다.

## 증명

:::idea
(1)과 (2)는 단일연결 공간과 쌍정칙 함수의 성질이고, (2)의 두 예는 직사각형이나 띠를 $\exp$로 옮긴 것입니다. (3)에서 별 모양이 아니라는 것은 아무 점 $p$를 잡아도 고리의 안쪽 원에 바짝 붙은 점 하나가 $p$에서 보이지 않는다는 것으로 보입니다. (4)는 $1/(z - b)$의 적분, (5)의 (i)은 판 카펜 정리의 따름정리입니다.
:::

:::hint
(3)에서 $p$의 실수부가 $0$ 이하라 하고 $q = 1 + (1 + i)/20$을 보세요. $p$와 $q$를 잇는 선분에서 $q$ 쪽으로 $2/3$만큼 간 점의 절댓값은 얼마나 되나요?
:::

:::proof
**(1)의 증명.** 별 모양 열린집합은 [[simply-connected-space|단일연결 공간]]의 (4)의 (iii)에 의해 단일연결이고 열린집합이므로 단일연결 영역이다. 둘째 조건을 만족하는 $G$는 [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (1)의 조건을 만족하므로 단일연결 공간의 (4)의 (ii)에 의해 단일연결이다. $\mathbb{C}$와 $B(a, r)$는 별 모양 열린집합이고([[star-shaped-open-set|별 모양 열린집합]]의 (1)), $\Omega$는 [[principal-logarithm|주 로그]]의 (1)의 (iii)에 의해 그렇다. $\mathfrak{H}$, $\mathbb{H}_0$, $\operatorname{Strip}(\alpha, \beta)$는 $\operatorname{Im} z$나 $\operatorname{Re} z$에 대한 부등식으로 정한 열린집합이고, $0 \le t \le 1$에서 $\operatorname{Im}((1 - t)z + tw) = (1 - t)\operatorname{Im} z + t \operatorname{Im} w$이며 실수부도 같으므로 둘째 조건을 만족한다.

**(2)의 증명.** [[biholomorphic-function|쌍정칙 함수]]의 (4)에 의해 $f(G)$는 열린집합이고 $f$는 $G$에서 $f(G)$로의 쌍정칙 함수이다. 그 항목의 (3)에 의해 $f(G)$는 단일연결이다.

(i) [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (2)에 의해 $\exp$는 $\operatorname{Strip}(\alpha, \beta)$에서 $\operatorname{Sect}(\alpha, \beta)$로의 쌍정칙 함수를 준다. (1)에 의해 띠는 단일연결 영역이다.

(ii) $S = \{w \in \operatorname{Strip}(\alpha, \beta) : \ln R_1 < \operatorname{Re} w < \ln R_2\}$로 두자. $S$는 열린집합이고 (1)의 둘째 조건을 만족하므로 단일연결 영역이다. $\exp$는 띠에서 단사이므로 $S$에서도 단사이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해 $|\exp(w)| = \exp(\operatorname{Re} w)$이고 $\ln$과 실수의 지수함수는 서로 역함수인 순증가함수이므로([[natural-logarithm]]의 (3), [[exponential-function|지수함수]]의 (1)), $w \in \operatorname{Strip}(\alpha, \beta)$에 대하여 $R_1 < |\exp(w)| < R_2$인 것은 정확히 $w \in S$일 때이다. 따라서 $\exp(S)$가 적은 집합이고, 앞의 것에 의해 단일연결 영역이다.

**(3)의 증명.** 이 집합을 $E$라 하자. 기본 함수가 주는 쌍정칙 함수의 (2)에 의해 $\mathfrak{H} = \operatorname{Sect}(0, \pi)$이므로, $E$는 (2)의 (ii)에서 $\alpha = 0$, $\beta = \pi$, $R_1 = 1$, $R_2 = 2$로 둔 집합이고 단일연결 영역이다.

$p \in E$라 하고 $E$가 $p$에 대해 별 모양이 아님을 보인다. 먼저 $\operatorname{Re} p \le 0$이라 하자.
$$
q = 1 + \frac{1 + i}{20} = \frac{21 + i}{20}
$$
로 두면 $\operatorname{Im} q > 0$이고 $|q|^2 = 442/400$은 $1$과 $4$ 사이에 있으므로 $q \in E$이다. $|p|^2 < 4$이고 $\operatorname{Re} p \le 0$이므로
$$
\begin{aligned}
|p + 2|^2 &= |p|^2 + 4\operatorname{Re} p + 4 \\
&< 8
\end{aligned}
$$
이고, $|2(q - 1)| = \sqrt{2}/10$이다. $m = p + \frac{2}{3}(q - p) = \frac{1}{3}(p + 2q)$로 두면
$$
\begin{aligned}
|3m| &= |(p + 2) + 2(q - 1)| \\
&< 2\sqrt{2} + \frac{\sqrt{2}}{10} \\
&= \frac{21\sqrt{2}}{10} < 3
\end{aligned}
$$
이다. 마지막 부등호는 $(21\sqrt{2})^2 = 882 < 900$에서 나온다. 따라서 $|m| < 1$이고 $m \notin E$이다. $m$은 $p$와 $q$를 잇는 선분 위의 점이므로 $E$는 $p$에 대해 별 모양이 아니다.

$\operatorname{Re} p > 0$이면 $z$에서의 값이 $-\overline{z}$인 함수([[complex-conjugate|켤레복소수]])를 $\rho$라 하자. $\rho$는 실수부의 부호만 바꾸므로 $E$를 $E$로 보내고, 실수 $t$에서 $\rho(z + t(w - z)) = \rho(z) + t(\rho(w) - \rho(z))$이다. $\rho(p)$는 실수부가 음수인 $E$의 점이므로 앞의 것에 의해 $\rho(p)$와 $q$를 잇는 선분 위에 $E$에 들지 않는 점 $m$이 있다. $\rho(\rho(z)) = z$이므로 $\rho(m)$은 $p$와 $\rho(q) \in E$를 잇는 선분 위의 점이고 $E$에 들지 않는다. 그러므로 $E$는 어느 점에 대해서도 별 모양이 아니다.

**(4)의 증명.** $K = \{z \in \mathbb{C} : |z - a| = r\}$라 하면 $K \subseteq G \subseteq \mathbb{C} - \{b\}$이다. $z$에서의 값이 $1/(z - b)$인 함수 $G \to \mathbb{C}$는 정칙함수이고, [[integrals-over-circles|원 경로 위의 적분]]의 (6)에 의해 $G$ 위의 복소 원시함수를 갖지 않는다. $G$가 단일연결 영역이면 [[cauchy-theorem-for-simply-connected-regions|단일연결 영역의 코시 정리]]의 (1)에 어긋난다.

(i) $r = (R_1 + R_2)/2$로 두면 $R_1 < r < R_2$이므로 두 집합은 모두 원 $|z - a| = r$를 품고, $b = a$는 두 집합에 들지 않는다. 두 집합은 열린집합이다([[annulus|원환 영역]]의 (2)와 (7)의 (i)).

(ii) $B(p, s) \subseteq G$인 양수 $s$를 잡고 $a = b = p$, $r = s/2$로 둔다. $G - \{p\}$는 열린집합이다.

(iii) 뺀 집합의 점 $\iota(t)$는 $|\iota(t)| \le 2$이므로 원 $|z| = 3$은 이 집합의 부분집합이고, $0$은 빠져 있다. $a = b = 0$, $r = 3$으로 둔다. 이 집합이 열린집합임을 보자. $z = x + yi$가 이 집합의 점이면 $y \ne 0$이거나 $|x| > 2$이다. $y \ne 0$이면 $B(z, |y|)$의 점은 허수부가 $0$이 아니고, $|x| > 2$이면 $B(z, |x| - 2)$의 점은 실수부의 절댓값이 $2$보다 크다. 두 공은 모두 이 집합의 부분집합이다.

**(5)의 증명.** (i) $U$와 $V$는 경로연결이고, $U \cap V$는 연결인 열린집합이므로 [[open-connected-sets-are-path-connected|열린 연결 부분집합은 경로연결이다]]의 (4)에 의해 경로연결이다. $x_0 \in U \cap V$를 하나 정하고 $X = U \cup V$로 두면 $U$, $V$는 $X$의 열린집합이고, [[van-kampen-consequences|판 카펜 정리의 따름정리]]의 (5)에 의해 $X$는 단일연결이다. $X$는 $\mathbb{C}$의 열린집합이다.

(ii) $\Omega$는 (1)에 의해, $V$는 단사인 정칙함수 $-z$에 의한 $\Omega$의 상이므로 (2)에 의해 단일연결 영역이다. $z \in \Omega$인 것은 정확히 $\operatorname{Im} z \ne 0$이거나 $\operatorname{Re} z > 0$일 때이고([[principal-logarithm|주 로그]]의 (1)의 (i)), $z \in V$인 것은 정확히 $\operatorname{Im} z \ne 0$이거나 $\operatorname{Re} z < 0$일 때이다. 따라서 $U \cup V = \mathbb{C} - \{0\}$이고, 이것은 (4)의 (ii)에 의해 단일연결 영역이 아니다.

(iii) (ii)에서 적은 조건에 의해 $U \cap V = \{z \in \mathbb{C} : \operatorname{Im} z \ne 0\}$이다. 이것은 $\operatorname{Im} z > 0$인 점의 집합과 $\operatorname{Im} z < 0$인 점의 집합의 합집합이고, 두 집합은 공집합이 아닌 서로소인 열린집합이므로 [[connected-space|연결공간]]의 정의에 의해 연결이 아니다. 그래서 영역이 아니고 단일연결 영역도 아니다. 이것으로 (ii)의 가정도 확인된다.
:::

## 예시와 반례

:::example[디귿 자 모양 이어 붙이기]
세 직사각형을 다음과 같이 둡니다. $z = x + yi$로 씁니다.
$$
\begin{aligned}
A &: 0 < x < 1,\ 0 < y < 3 \\
B &: 0 < x < 3,\ 0 < y < 1 \\
C &: 2 < x < 3,\ 0 < y < 3
\end{aligned}
$$
세 집합은 모두 (1)에 의해 단일연결 영역입니다. $A \cap B$는 한 변이 $1$인 정사각형이므로 (5)의 (i)에 의해 $A \cup B$는 단일연결 영역입니다. $A \cap C$는 공집합이므로 $(A \cup B) \cap C = B \cap C$이고 이것도 정사각형입니다. 따라서 $A \cup B \cup C$는 단일연결 영역입니다.
:::

:::counterexample[네 번째 조각으로 고리를 닫으면]
위의 $W = A \cup B \cup C$에 $D : 0 < x < 3,\ 2 < y < 3$을 이어 붙입니다. $W \cap D$는 $0 < x < 1$인 조각과 $2 < x < 3$인 조각의 두 덩어리여서 (5)의 (i)을 쓸 수 없습니다. $W \cup D$는 한 변이 $3$인 열린 정사각형에서 $1 \le x \le 2$, $1 \le y \le 2$인 점을 뺀 것입니다. $a = \frac{3}{2} + \frac{3}{2}i$를 중심으로 하고 반지름이 $\frac{6}{5}$인 원을 봅시다. 원의 점은 $|x - \frac{3}{2}|$와 $|y - \frac{3}{2}|$가 모두 $\frac{6}{5} < \frac{3}{2}$ 이하이고, 둘의 제곱의 합이 $\frac{36}{25}$이므로 둘 가운데 하나는 $\frac{1}{2}$보다 큽니다. 그래서 원은 $W \cup D$에 들고 $a$는 들지 않습니다. (4)에 의해 $W \cup D$는 단일연결 영역이 아닙니다.
:::

:::counterexample[지수함수의 상]
$\mathbb{C}$는 단일연결 영역이고 $\exp$는 정칙함수([[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (1))이지만 그 상 $\mathbb{C} - \{0\}$은 단일연결 영역이 아닙니다. $\exp$가 단사가 아니기 때문입니다. $\exp$는 $z$와 $z + 2\pi i$를 같은 점으로 보냅니다. (2)의 두 예에서 $\beta - \alpha \le 2\pi$라고 한 것은 $\exp$가 단사인 띠에서 옮기려는 것입니다.
:::

## 확인 질문

:::check[단위 원판에서 0 이상인 실수를 빼면 단일연결 영역인가요?]
그렇습니다. 이 집합은 $B(0, 1)$과 $V = \{-z : z \in \Omega\}$의 교집합입니다. $p = -\frac{1}{2}$로 두면 두 집합은 모두 $p$에 대해 별 모양입니다. $V$에서 확인해 봅시다. $z \in V$이고 $0 \le t \le 1$일 때 $p + t(z - p)$의 허수부는 $t \operatorname{Im} z$입니다. $t \operatorname{Im} z \ne 0$이면 이 점은 $V$에 듭니다. $t = 0$이면 점은 $p$이고, $\operatorname{Im} z = 0$이면 $z$는 음수이므로 이 점도 음수입니다. 따라서 교집합도 $p$에 대해 별 모양인 열린집합이고 (1)에 의해 단일연결 영역입니다. 점 $0$ 하나를 뺀 것과 달리, 뺀 집합이 원판의 가장자리까지 이어져 있어서 $0$ 둘레를 도는 원이 이 집합에 들지 못합니다.
:::

:::check[(5)의 (i)에서 교집합이 공집합이면 어떻게 되나요?]
$U$와 $V$가 모두 공집합이 아니면 $U \cup V$는 서로소인 공집합이 아닌 두 열린집합의 합집합이라 연결이 아니고, 단일연결 영역이 아닙니다. $U$가 공집합이면 $U \cup V = V$이므로 단일연결 영역입니다.
:::

:::check[두 고리 ann(0; 1, 2) 와 ann(3; 1, 2) 의 합집합은 단일연결 영역인가요?]
아닙니다. 이 합집합에서 $0$이 빠졌는지 보면, $|0 - 3| = 3$이므로 $0$은 둘째 고리에 들지 않고 첫째 고리에도 들지 않습니다. 첫째 고리는 원 $|z| = \frac{3}{2}$을 품으므로 (4)를 $a = b = 0$, $r = \frac{3}{2}$으로 쓸 수 있습니다.
:::
