---
title: p진수체의 위상
title_en: The Topology of the p-adic Numbers
aliases: [p진수체의 열린집합, p진수의 공을 나누기, p진수체는 완전 비연결이다, topology of the p-adic numbers]
kind: proposition
field: topology
msc: ["54H13", "11S99", "54E35"]
level: undergrad
summary: "p진수체에서 공은 모두 한 점에 p 의 정수 제곱의 배수 전체를 더한 집합이고, 그런 집합 하나는 같은 꼴의 더 작은 집합 p 개로 겹치지 않게 갈린다. p진수체는 완전 비연결이고 고립점이 없으며, 자연수 전체는 p진 정수환에서 조밀하다."
requires: [prime-number, well-ordering-principle, limit-of-sequence, real-power, metric-space, open-ball, open-set-in-metric-space, topological-space, neighborhood, subspace-topology, dense-subset, closure-by-neighborhoods, cluster-point-in-a-space, continuity-in-metric-spaces, homeomorphism, connected-space, totally-disconnected-space, absolute-value-on-a-field, continuity-of-field-operations, balls-in-ultrametric-space, ultrametric-space, p-adic-numbers, completeness-of-p-adic-numbers, p-adic-integers]
proof: full
sources:
  - ref: semmes-p-adic-numbers
    loc: "p.7, 식 (44)와 그 뒤의 두 문단"
    checked: original
    note: "출처는 (1)의 닫힌 공을 cell 이라 부르고, cell 하나가 서로 만나지 않는 pⁿ 개의 더 작은 cell 의 합집합이라는 것과, 모든 cell 이 p진 정수환을 옮기고 늘여서 얻어진다는 것을 적는다. (2)와 (7)의 내용이다. 증명은 p진 정수환이 pⁿ 의 배수 전체의 평행이동으로 나뉜다는 한 문장이다. cell 이 열린집합이면서 닫힌집합이고 p진수체가 완전 비연결이라는 것은 식 (44) 바로 뒤의 문단에 있고, 두 cell 은 한쪽이 다른 쪽에 포함되거나 서로 만나지 않는다는 것도 거기에 있다. 뒤의 것은 (1)의 (iii)과 이어진다. 출처는 cell 을 반지름 p^l 인 닫힌 공으로 정하고 그 지름을 p^{−l} 이라 적는데, 두 지수의 부호가 서로 맞지 않는다."
  - ref: caruso-p-adic-computations
    loc: "1.1.3절 Valuation and norm 의 끝에서 둘째 문단 (p.6–7); 1.1.4절 Completeness, Proposition 1.2 의 증명의 마지막 문단 (p.7); 1.1.5절 Tree representation, Definition 1.4 와 그 뒤의 문단 (p.8), Definition 1.5 (p.9)"
    checked: original
    note: "출처는 p진 거리의 값이 띄엄띄엄 있어서 반지름이 양수인 닫힌 공이 열린 공이기도 하다고 적는다. (1)에서 두 종류의 공이 같은 꼴로 나오는 까닭이다. 1.1.5절은 p진 정수환 안의 공을 interval 이라 부르고, 높이가 h 인 것이 정확히 pʰ 개 있다고 적으며, 공들의 포함 관계를 나무로 그린다. (2)를 되풀이한 그림이다. 정수 전체가 p진 정수환에서 조밀하다는 것은 Proposition 1.2 의 증명 안에 있고, 거기서 쓰는 부분합은 0 이상인 정수이므로 (6)의 자연수 꼴과 거의 같다. Definition 1.5 는 중심이 p진수이고 반지름이 p^{−h} 인 닫힌 공을 ℚ_p 의 bounded interval 이라 부른다. (1)의 공과 같은 대상이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.3절 The Topology of Q_N (is Weird), Lemma 14.2.11, Lemma 14.2.12, Proposition 14.2.13 (p.152); 15.1절 Finite Residue Field Case, Remark 15.1.10 뒤의 식 (p.160)"
    checked: original
    note: "출처는 N진수의 공간에서 열린 공이 닫힌집합이기도 하다는 것과 연결 부분집합이 공집합과 한 점 집합뿐이라는 것을 증명한다. (3)의 (ii), (iii)에 해당한다. Lemma 14.2.11 은 중심 사이의 거리가 r 이상이면 반지름이 r 인 두 열린 공이 만나지 않는다는 것이고, (1)의 (iii)의 뒷부분과 겹친다. p.160 은 잉여류 a + πⁿO 를 서로 만나지 않는 q 개의 더 작은 잉여류로 나눈다. ℚ_p 이면 (2)의 m = 1 인 경우이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Problems 절의 문제 [Totally disconnected], tex/calculus/p-adic.tex:679–683"
    checked: original
    note: "p진 정수의 공간과 p진수체가 완전 비연결임을 보이라는 문제이다. (3)의 (iii)이다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/RingHoms.lean:501 (denseRange_natCast), :512 (denseRange_intCast)"
    checked: original
    note: "0 이상인 정수 전체와 정수 전체가 p진 정수환에서 조밀하다는 정리로, (6)에 해당한다. 출처의 ℕ 은 0 을 포함한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진수체 $\mathbb{Q}_p$에는 거리 $|x - y|_p$와 그 거리위상을 준다([[p-adic-numbers|p진수체]]의 (2)). $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 $a + p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이고, 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[open-ball|열린 공]]의 것이다. 분리는 [[connected-space|연결공간]], 집적점과 고립점은 [[cluster-point-in-a-space|집적점 (위상공간)]], 조밀하다는 말은 [[dense-subset|조밀한 부분집합]]의 것이다. $\mathbb{Q}_p$의 부분집합에는 부분공간 위상을 준다. 아래에서 $a, b \in \mathbb{Q}_p$이고 $n$은 정수이며, $n$은 음수여도 된다.

1. (공의 꼴) $r$이 양의 실수이면 다음이 성립한다.
   - (i) $p^{-n} \le r$인 정수 $n$ 가운데 가장 작은 것이 있고, 그 $n$에 대하여 $C(a, r) = a + p^n\widehat{\mathbb{Z}}_p$이다.
   - (ii) $p^{-n} < r$인 정수 $n$ 가운데 가장 작은 것이 있고, 그 $n$에 대하여 $B(a, r) = a + p^n\widehat{\mathbb{Z}}_p$이다.
   - (iii) $a - b \in p^n\widehat{\mathbb{Z}}_p$이면 $a + p^n\widehat{\mathbb{Z}}_p = b + p^n\widehat{\mathbb{Z}}_p$이고, 그렇지 않으면 두 집합은 만나지 않는다.
2. (공을 나누기) $m$이 $0$ 이상인 정수이면 $a + p^n\widehat{\mathbb{Z}}_p$는 $p^m$개의 집합
   $$
   \begin{gathered}
   a + s p^n + p^{n+m}\widehat{\mathbb{Z}}_p \\
   (s = 0, 1, \dots, p^m - 1)
   \end{gathered}
   $$
   의 합집합이고, 이것들은 어느 둘도 서로 만나지 않는다. 특히 $m = 1$이면 $p$개로, $n = 0$이고 $a = 0$이면 $\widehat{\mathbb{Z}}_p$가 $s + p^m\widehat{\mathbb{Z}}_p$ 꼴의 $p^m$개로 나뉜다.
3. (열린집합과 닫힌집합)
   - (i) $U \subseteq \mathbb{Q}_p$가 열린집합인 것은 정확히 $U$의 모든 점 $x$에 대하여 $x + p^m\widehat{\mathbb{Z}}_p \subseteq U$인 자연수 $m$이 있을 때이다.
   - (ii) $a + p^n\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$에서 열린집합이면서 닫힌집합이다. $\widehat{\mathbb{Z}}_p$와 $\widehat{\mathbb{Z}}_p^{\times}$도 그렇다.
   - (iii) $\mathbb{Q}_p$와 그 모든 부분집합은 [[totally-disconnected-space|완전 비연결 공간]]이다.
4. (두 열린집합으로 가르기) $(\widehat{\mathbb{Z}}_p, \mathbb{Q}_p - \widehat{\mathbb{Z}}_p)$는 $\mathbb{Q}_p$의 분리이고, $(p\widehat{\mathbb{Z}}_p, \widehat{\mathbb{Z}}_p^{\times})$는 $\widehat{\mathbb{Z}}_p$의 분리이다. 따라서 $\mathbb{Q}_p$와 $\widehat{\mathbb{Z}}_p$는 연결공간이 아니다.
5. (고립점이 없다) $U$가 $\mathbb{Q}_p$의 열린집합이면 $U$의 모든 점은 $U$의 집적점이다. 따라서 $\mathbb{Q}_p$에도 $\widehat{\mathbb{Z}}_p$에도 고립점이 없다.
6. (자연수의 조밀성) $c \in \widehat{\mathbb{Z}}_p$이고 $m \ge 0$이 정수이면 $c + p^m\widehat{\mathbb{Z}}_p$에 속하는 자연수가 있다. 따라서 자연수 전체의 집합 $j_p(\mathbb{N})$과 정수 전체의 집합 $j_p(\mathbb{Z})$는 $\widehat{\mathbb{Z}}_p$에서 조밀하다.
7. (옮기기와 늘이기) $c \in \mathbb{Q}_p$이고 $c \ne 0$이며 $c$에서 $p$의 지수가 $k$라 하자. $x \in \mathbb{Q}_p$에서의 값이 $a + cx$인 함수 $\mathbb{Q}_p \to \mathbb{Q}_p$는 [[homeomorphism|위상동형사상]]이고, $b + p^n\widehat{\mathbb{Z}}_p$의 상은 $a + cb + p^{n+k}\widehat{\mathbb{Z}}_p$이다. 특히 $x$에서의 값이 $a + p^n x$인 함수는 $\widehat{\mathbb{Z}}_p$를 $a + p^n\widehat{\mathbb{Z}}_p$로 옮긴다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$ of $p$-adic numbers carries the metric $|x - y|_p$ and its metric topology. The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers, the sets $a + p^n\widehat{\mathbb{Z}}_p$, the open balls $B(a, r)$ and the closed balls $C(a, r)$ are as before. Separations, cluster points, isolated points and dense subsets have their usual meaning. Subsets of $\mathbb{Q}_p$ carry the subspace topology. Below $a, b \in \mathbb{Q}_p$ and $n$ is an integer, possibly negative.

1. (Shape of balls) If $r$ is a positive real number, then the following hold.
   - (i) There is a least integer $n$ with $p^{-n} \le r$, and for this $n$ we have $C(a, r) = a + p^n\widehat{\mathbb{Z}}_p$.
   - (ii) There is a least integer $n$ with $p^{-n} < r$, and for this $n$ we have $B(a, r) = a + p^n\widehat{\mathbb{Z}}_p$.
   - (iii) If $a - b \in p^n\widehat{\mathbb{Z}}_p$, then $a + p^n\widehat{\mathbb{Z}}_p = b + p^n\widehat{\mathbb{Z}}_p$; otherwise the two sets are disjoint.
2. (Subdividing a ball) If $m \ge 0$ is an integer, then $a + p^n\widehat{\mathbb{Z}}_p$ is the union of the $p^m$ sets $a + sp^n + p^{n+m}\widehat{\mathbb{Z}}_p$ with $s = 0, 1, \dots, p^m - 1$, and these are pairwise disjoint. In particular, for $m = 1$ it splits into $p$ sets, and for $n = 0$ and $a = 0$ the ring $\widehat{\mathbb{Z}}_p$ splits into the $p^m$ sets $s + p^m\widehat{\mathbb{Z}}_p$.
3. (Open and closed sets)
   - (i) A set $U \subseteq \mathbb{Q}_p$ is open if and only if for every point $x$ of $U$ there is a positive integer $m$ with $x + p^m\widehat{\mathbb{Z}}_p \subseteq U$.
   - (ii) The set $a + p^n\widehat{\mathbb{Z}}_p$ is both open and closed in $\mathbb{Q}_p$. So are $\widehat{\mathbb{Z}}_p$ and $\widehat{\mathbb{Z}}_p^{\times}$.
   - (iii) $\mathbb{Q}_p$ and all its subsets are totally disconnected.
4. (Splitting into two open sets) $(\widehat{\mathbb{Z}}_p, \mathbb{Q}_p - \widehat{\mathbb{Z}}_p)$ is a separation of $\mathbb{Q}_p$, and $(p\widehat{\mathbb{Z}}_p, \widehat{\mathbb{Z}}_p^{\times})$ is a separation of $\widehat{\mathbb{Z}}_p$. Hence $\mathbb{Q}_p$ and $\widehat{\mathbb{Z}}_p$ are not connected.
5. (No isolated points) If $U$ is an open subset of $\mathbb{Q}_p$, then every point of $U$ is a cluster point of $U$. Hence neither $\mathbb{Q}_p$ nor $\widehat{\mathbb{Z}}_p$ has an isolated point.
6. (Density of the positive integers) If $c \in \widehat{\mathbb{Z}}_p$ and $m \ge 0$ is an integer, then some positive integer belongs to $c + p^m\widehat{\mathbb{Z}}_p$. Hence the set $j_p(\mathbb{N})$ of positive integers and the set $j_p(\mathbb{Z})$ of integers are dense in $\widehat{\mathbb{Z}}_p$.
7. (Translation and scaling) Let $c \in \mathbb{Q}_p$, $c \ne 0$, and let $k$ be the exponent of $p$ in $c$. The function $\mathbb{Q}_p \to \mathbb{Q}_p$ whose value at $x$ is $a + cx$ is a homeomorphism, and it maps $b + p^n\widehat{\mathbb{Z}}_p$ onto $a + cb + p^{n+k}\widehat{\mathbb{Z}}_p$. In particular the function with value $a + p^n x$ at $x$ maps $\widehat{\mathbb{Z}}_p$ onto $a + p^n\widehat{\mathbb{Z}}_p$.
:::

## 직관

(2)는 이 공간의 설계도입니다. $\widehat{\mathbb{Z}}_p$는 첫 자릿수에 따라 $p$개의 방으로 나뉘고, 방마다 다음 자릿수에 따라 다시 $p$개의 작은 방으로 나뉩니다. 이 일이 끝없이 되풀이됩니다. 점 하나를 찾아가는 것은 갈림길마다 어느 방으로 들어갈지 정하는 것이고, 두 점이 가깝다는 것은 오랫동안 같은 방에 있었다는 것입니다.

방의 크기는 $p^{-n}$ 꼴밖에 없습니다. 반지름을 조금 늘이거나 줄여도 다음 크기에 닿기 전까지는 같은 공이고, 그래서 (1)에서는 공마다 정수 $n$ 하나만 적으면 됩니다. 앞으로 "점 $x$의 가까이"라는 말은 $x + p^n\widehat{\mathbb{Z}}_p$라는 식으로 바꾸어 쓸 수 있습니다.

방과 방은 맞닿아 있지 않습니다. 크기가 같은 두 방에서 하나씩 잡은 점은 언제나 방의 크기보다 멀리 떨어져 있어서, 방 하나를 통째로 떼어 내도 잘린 자리가 남지 않습니다. 그래서 공간이 열린 조각으로 쉽게 갈라지고, (3)의 (iii)처럼 두 점을 이어 주는 연결집합도 없습니다. 그렇다고 점들이 외따로 있는 것은 아닙니다. 아무리 작은 방에도 점이 끝없이 많습니다. 어느 두 점이나 갈라놓을 수 있는데 외톨이인 점은 없다는 것이 이 위상의 특징입니다.

(7)은 어느 방이나 똑같이 생겼다는 말입니다. $\widehat{\mathbb{Z}}_p$에서 증명한 것을 다른 공으로 옮길 때 씁니다.

## 증명

:::idea
(1)은 $p$진 절댓값이 $p$의 정수 제곱만 값으로 갖는다는 것에서 나옵니다. (2)는 $p$진 정수를 법 $p^m$으로 어림하는 하나뿐인 정수를 쓴 것입니다. 나머지는 이 둘과 초거리 공간의 공에 관한 정리를 읽는 일입니다.
:::

:::hint
$x = a + p^n y$로 두고 $y$를 $p^m$을 법으로 $0$ 이상 $p^m$ 미만의 정수로 바꾸어 봅시다.
:::

:::hint
(6)에서 $c$와 합동인 정수 $e$를 찾았는데 $e = 0$이면 자연수가 아닙니다. $e$ 대신 쓸 수 있는 수는 무엇일까요?
:::

:::proof
**(1).** $|p|_p < 1$이므로 [[continuity-of-field-operations|절댓값과 극한]]의 (5)와 (1)에 의해 $n$번째 항이 $p^{-n}$인 실수열은 $0$으로 수렴한다. 따라서 $p^{-n} < r$인 자연수 $n$이 있고, $p^{-l} < 1/r$, 곧 $p^{l} > r$인 자연수 $l$이 있다. 정수 $n$이 $p^{-n} \le r$을 만족하면 $p^{-n} < p^{l}$이므로 $n > -l$이다([[real-power|양수의 실수 거듭제곱]]의 (6)의 (i)). 그러므로 $p^{-n} \le r$인 정수 전체의 집합과 $p^{-n} < r$인 정수 전체의 집합은 공집합이 아니고 아래로 유계이며, [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소를 갖는다.

(i) $n$이 그 최소 원소이면 $p^{-n} \le r < p^{-n+1}$이다. $x \in \mathbb{Q}_p$에 대하여 $|x - a|_p \le p^{-n}$이면 $|x - a|_p \le r$이다. 거꾸로 $|x - a|_p \le r$이면 $|x - a|_p < p^{-(n-1)}$이고, [[p-adic-numbers|p진수체]]의 (3)의 (iii)에 의해 $|x - a|_p \le p^{-n}$이다. 따라서 $C(a, r) = C(a, p^{-n})$이고, 이것은 [[p-adic-integers|p진 정수환]]의 (3)의 (i)에 의해 $a + p^n\widehat{\mathbb{Z}}_p$이다.

(ii) $n$이 그 최소 원소이면 $p^{-n} < r \le p^{-n+1}$이다. $|x - a|_p \le p^{-n}$이면 $|x - a|_p < r$이고, $|x - a|_p < r$이면 $|x - a|_p < p^{-(n-1)}$이므로 $|x - a|_p \le p^{-n}$이다. 따라서 $B(a, r) = a + p^n\widehat{\mathbb{Z}}_p$이다.

(iii) 두 집합은 $C(a, p^{-n})$과 $C(b, p^{-n})$이다. $\mathbb{Q}_p$는 초거리 공간이다([[ultrametric-space|초거리 공간]]의 (3)). $a - b \in p^n\widehat{\mathbb{Z}}_p$이면 $b \in C(a, p^{-n})$이므로 [[balls-in-ultrametric-space|초거리 공간의 공]]의 (1)에 의해 두 공은 같다. 두 공이 $x$에서 만나면 $x - a$와 $x - b$가 $p^n\widehat{\mathbb{Z}}_p$에 들고, 강한 삼각부등식에 의해 $a - b = (x - b) - (x - a)$도 그렇다.

**(2).** $x \in a + p^n\widehat{\mathbb{Z}}_p$라 하고 $x = a + p^n y$, $y \in \widehat{\mathbb{Z}}_p$로 쓰자. $0 \le s < p^m$인 정수 $s$에 대하여
$$
\begin{aligned}
&|x - (a + sp^n)|_p \\
&\quad = |p^n(y - s)|_p \\
&\quad = p^{-n}|y - s|_p
\end{aligned}
$$
이므로, $x \in a + sp^n + p^{n+m}\widehat{\mathbb{Z}}_p$인 것은 정확히 $|y - s|_p \le p^{-m}$일 때이다. [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (i)에 의해 그런 $s$는 정확히 하나 있다. 곧 $x$는 $p^m$개의 집합 가운데 정확히 하나에 든다. 거꾸로 $sp^n \in p^n\widehat{\mathbb{Z}}_p$이고 $p^{n+m}\widehat{\mathbb{Z}}_p \subseteq p^n\widehat{\mathbb{Z}}_p$이므로 이 집합들은 모두 $a + p^n\widehat{\mathbb{Z}}_p$에 포함된다.

**(3).** (i) $U$가 열린집합이고 $x \in U$이면 $B(x, r) \subseteq U$인 양의 실수 $r$이 있다([[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]). $p^{-m} < r$인 자연수 $m$을 잡으면 $x + p^m\widehat{\mathbb{Z}}_p = C(x, p^{-m}) \subseteq B(x, r) \subseteq U$이다. 거꾸로 $x + p^m\widehat{\mathbb{Z}}_p \subseteq U$이면 $B(x, p^{-m+1}) = x + p^m\widehat{\mathbb{Z}}_p \subseteq U$이다.

(ii) 첫 문장은 [[balls-in-ultrametric-space|초거리 공간의 공]]의 (3)이다. $\widehat{\mathbb{Z}}_p$는 $a = 0$, $n = 0$인 경우이고, $\widehat{\mathbb{Z}}_p^{\times} = \{x \in \mathbb{Q}_p : |x|_p = 1\}$은 같은 항목의 (3)의 $\{x : d(0, x) = r\}$ 꼴의 집합이다.

(iii) [[balls-in-ultrametric-space|초거리 공간의 공]]의 (4)와 [[totally-disconnected-space|완전 비연결 공간]]의 (4)이다.

**(4).** $\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$에서 열린집합이면서 닫힌집합이고, $0 \in \widehat{\mathbb{Z}}_p$이며 $p^{-1} \notin \widehat{\mathbb{Z}}_p$이다. [[connected-space|연결공간]]의 (1)에 의해 첫 순서쌍은 $\mathbb{Q}_p$의 분리이다. $p\widehat{\mathbb{Z}}_p$와 $\widehat{\mathbb{Z}}_p^{\times}$는 (3)의 (ii)에 의해 $\mathbb{Q}_p$에서 열려 있으므로 $\widehat{\mathbb{Z}}_p$에서도 열려 있다([[subspace-topology|부분공간 위상]]의 (3)의 (i)). [[p-adic-integers|p진 정수환]]의 (2)의 (i)에 의해 둘은 만나지 않고 합집합이 $\widehat{\mathbb{Z}}_p$이며, $0$과 $1$을 하나씩 원소로 갖는다.

**(5).** $x \in U$이고 $V$가 $x$의 근방이라 하자. $V \cap U$는 $x$의 근방이므로([[neighborhood|근방]]의 (2)) (3)의 (i)에 의해 $x + p^m\widehat{\mathbb{Z}}_p \subseteq V \cap U$인 자연수 $m$이 있다. $x + p^m$은 이 집합에 들고 $x$와 다르다. 따라서 $x$는 $U$의 집적점이고 $U$의 고립점이 아니다. $\mathbb{Q}_p$와 $\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$의 열린집합이다.

**(6).** [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (i)에 의해 $|c - e|_p \le p^{-m}$이고 $0 \le e < p^m$인 정수 $e$가 있다. $e + p^m$은 자연수이고 $c - (e + p^m) \in p^m\widehat{\mathbb{Z}}_p$이므로 $e + p^m \in c + p^m\widehat{\mathbb{Z}}_p$이다.

$W$가 $\widehat{\mathbb{Z}}_p$에서 열린, 공집합이 아닌 집합이라 하고 $c \in W$라 하자. $\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$에서 열려 있으므로 $W$도 $\mathbb{Q}_p$에서 열려 있다([[subspace-topology|부분공간 위상]]의 (3)의 (ii)). (3)의 (i)에 의해 $c + p^m\widehat{\mathbb{Z}}_p \subseteq W$인 자연수 $m$이 있고, 이 집합에 속하는 자연수가 있다. [[closure-by-neighborhoods|근방으로 본 폐포]]의 (4)에 의해 $j_p(\mathbb{N})$은 $\widehat{\mathbb{Z}}_p$에서 조밀하다. $j_p(\mathbb{N}) \subseteq j_p(\mathbb{Z}) \subseteq \widehat{\mathbb{Z}}_p$이므로 $j_p(\mathbb{Z})$도 같은 판정을 만족한다.

**(7).** 이 함수를 $f$라 하면 모든 $x, y \in \mathbb{Q}_p$에서 $|f(x) - f(y)|_p = |c|_p |x - y|_p$이다. 양의 실수 $\varepsilon$에 대하여 $\delta = \varepsilon/|c|_p$로 두면 $|x - y|_p < \delta$일 때 $|f(x) - f(y)|_p < \varepsilon$이므로, $f$는 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에 의해 연속이다. $y$에서의 값이 $-c^{-1}a + c^{-1}y$인 함수 $g$도 같은 꼴이므로 연속이고, $g(f(x)) = x$, $f(g(y)) = y$이다. [[homeomorphism|위상동형사상]]의 (5)에 의해 $f$는 위상동형사상이다.

$x \in b + p^n\widehat{\mathbb{Z}}_p$인 것은 $|x - b|_p \le p^{-n}$인 것이고, $|c|_p = p^{-k} > 0$이므로 이것은 $|f(x) - f(b)|_p \le p^{-(n+k)}$, 곧 $f(x) \in a + cb + p^{n+k}\widehat{\mathbb{Z}}_p$와 같은 말이다. $f$는 전사이므로 상은 이 집합 전체이다. $\widehat{\mathbb{Z}}_p$는 $b = 0$과 지수 $0$의 경우이고, $p^n$에서 $p$의 지수는 $n$이다.
:::

## 예시와 반례

:::example[반지름이 10 인 3진수의 공]
$\mathbb{Q}_3$에서 $C(0, 10)$과 $B(0, 9)$를 (1)의 꼴로 적어 봅시다. $3^{-n} \le 10$인 가장 작은 정수는 $n = -2$이므로 $C(0, 10) = 3^{-2}\widehat{\mathbb{Z}}_3$입니다. $3^{-n} < 9$인 가장 작은 정수는 $n = -1$이므로 $B(0, 9) = 3^{-1}\widehat{\mathbb{Z}}_3$입니다. $C(0, 9)$는 $C(0, 10)$과 같습니다. $9$보다 크고 $27$보다 작은 거리가 없기 때문입니다.
:::

:::example[2진 정수환을 네 조각으로 나누기]
$p = 2$, $m = 2$이면 $\widehat{\mathbb{Z}}_2$는 $4\widehat{\mathbb{Z}}_2$, $1 + 4\widehat{\mathbb{Z}}_2$, $2 + 4\widehat{\mathbb{Z}}_2$, $3 + 4\widehat{\mathbb{Z}}_2$로 나뉩니다. $-1$은 넷째 조각에 듭니다. $\dfrac{1}{3}$도 $\dfrac{1}{3} - 3 = -\dfrac{8}{3}$이 $4$의 배수이므로 넷째 조각에 듭니다. 가역원은 둘째와 넷째 조각의 원소이고, $\widehat{\mathbb{Z}}_2^{\times} = 1 + 2\widehat{\mathbb{Z}}_2$입니다.
:::

:::counterexample[실수의 구간 [0, 1]]
보통 위상에서 $[0, 1]$은 공집합이 아닌 두 열린집합으로 갈리지 않습니다. $[0, 1]$을 반으로 나누면 $\left[0, \dfrac{1}{2}\right]$과 $\left[\dfrac{1}{2}, 1\right]$이 $\dfrac{1}{2}$에서 만나고, $\dfrac{1}{2}$을 한쪽에만 넣으면 그쪽 조각은 $[0, 1]$에서 열린집합이 아니게 됩니다. (2)의 조각은 어느 점도 나누어 갖지 않으면서 모두 열린집합입니다.
:::

:::counterexample[보통 거리를 준 정수]
완전 비연결이라고 해서 고립점이 없는 것은 아닙니다. 보통 거리를 준 $\mathbb{Z}$는 완전 비연결이고 모든 점이 고립점입니다. 같은 집합 $\mathbb{Z}$에 $p$진 거리를 주면 $a$에 $a + p^n$이 얼마든지 가까이 있으므로 고립점이 하나도 없습니다.
:::

## 확인 질문

:::check[한 점 집합 $\{0\}$ 은 $\mathbb{Q}_p$ 에서 열린집합인가? 닫힌집합인가?]
닫힌집합이지만 열린집합은 아닙니다. 거리공간의 한 점 집합은 늘 닫혀 있습니다. 열린집합이라면 (3)의 (i)에 의해 $p^m\widehat{\mathbb{Z}}_p \subseteq \{0\}$인 $m$이 있어야 하지만 $p^m$은 $0$이 아닙니다. 공은 모두 열려 있고 닫혀 있지만, 닫힌집합이 모두 열려 있는 것은 아닙니다.
:::

:::check[홀수인 정수 전체의 $\mathbb{Q}_2$ 안의 폐포는 무엇인가?]
$1 + 2\widehat{\mathbb{Z}}_2 = \widehat{\mathbb{Z}}_2^{\times}$입니다. 이 집합은 닫혀 있고 홀수를 모두 포함하므로 폐포를 포함합니다. 거꾸로 $c \in 1 + 2\widehat{\mathbb{Z}}_2$이고 $m \ge 1$이면 (6)에 의해 $c + 2^m\widehat{\mathbb{Z}}_2$에 자연수가 있고, 그 자연수는 $c$와 법 $2$로 합동이므로 홀수입니다. $\mathbb{Q}_3$에서 같은 물음의 답은 $\widehat{\mathbb{Z}}_3$입니다. 자연수 $e$가 짝수이면 $e + 3^m$이 홀수이고 $3^m$만큼만 떨어져 있기 때문입니다.
:::
