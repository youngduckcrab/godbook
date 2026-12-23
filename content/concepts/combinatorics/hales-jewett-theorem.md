---
title: 헤일스–주잇 정리
title_en: The Hales–Jewett Theorem
aliases: [헤일스-주잇 정리, 색 초점, Hales-Jewett theorem, color focusing]
kind: theorem
field: combinatorics
msc: ["05D10"]
level: undergrad
summary: 공집합이 아닌 유한집합 A 와 색의 개수 r 이 주어지면, 길이 n 을 충분히 크게 잡을 때 A 의 원소를 n 개 늘어놓은 열 전체를 어떻게 r 색으로 칠해도 한 색인 조합적 직선이 있다. A 의 원소의 개수에 대한 귀납과 색 초점으로 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, recursion-theorem, mathematical-induction, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, pigeonhole-principle, well-ordering-principle, prime-number, even-and-odd, prime-power-divisors, number-of-functions, combinatorial-line]
proof: full
sources:
  - ref: mathlib4-ramsey-and-extremal
    loc: "HalesJewett.lean:15–32 (머리말), 249–284 (AlmostMono, ColorFocused), 340–447 (Line.exists_mono_in_high_dimension′), 449–457 (Line.exists_mono_in_high_dimension)"
    checked: original
    note: "(1)의 진술은 exists_mono_in_high_dimension 이고 증명의 길은 340–447행을 따른다. 출처와 다른 점은 다음과 같다. 출처는 공집합인 알파벳에서 귀납을 시작하고, 이 사이트는 원소가 하나인 알파벳에서 시작한다. 출처는 색의 개수보다 하나 많은 직선까지 초점 묶음을 늘려 모순을 얻고, 이 사이트는 색의 개수 r 과 같은 개수에서 멈춰 초점의 색이 그 r 개 가운데 하나라는 것을 쓴다. 출처의 묶음은 직선의 중복집합이고 이 사이트의 묶음은 번호를 붙인 열이다. 출처는 직선이 0 개인 묶음을 길이 0 에서 얻고, 이 사이트는 길이가 자연수일 때만 다루므로 길이 1 에서 시작한다. (2)는 이 사이트가 진술에 더했고, Line.horizontal(297–300행)로 직선 뒤에 점을 붙이는 것과 같은 방법으로 보인다. 예시 '글자가 둘일 때의 길이 r'은 이 사이트가 증명과 함께 적었다."
  - ref: conlon-fox-sudakov-graph-ramsey-theory
    loc: "3.5.1 The Erdős–Gyárfás function, p.31 (Shelah 의 원시 재귀 상한을 말하는 문장)"
    checked: original
    note: "역사 절의 근거로만 쓴다. 이 논문은 헤일스–주잇 정리를 진술하거나 증명하지 않고 Shelah 의 상한이 원시 재귀라는 것을 말한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
조합적 직선, 점, $r$-색칠, "한 색", 이어 붙인 점 $u \frown w$는 [[combinatorial-line|조합적 직선]]의 것이고, $A^{\{1, \dots, n\}}$은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

$A$가 공집합이 아닌 유한집합이고 $r$이 자연수라 하자. 다음이 성립한다.

1. (헤일스–주잇 정리) 자연수 $n$이 있어, $A^{\{1, \dots, n\}}$의 모든 $r$-색칠에 대하여 한 색인 $A^{\{1, \dots, n\}}$의 조합적 직선이 있다.
2. (길이를 늘리기) 자연수 $n$이 (1)의 성질을 가지면, $n' \ge n$인 모든 자연수 $n'$도 (1)의 성질을 갖는다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Combinatorial lines, points, $r$-colorings, "monochromatic" and the concatenation $u \frown w$ are as in the entry on combinatorial lines, and $A^{\{1, \dots, n\}}$ is as in the entry on the number of functions. The number of elements $|A|$ is as in the entry on its uniqueness.

Let $A$ be a nonempty finite set and $r$ a natural number. The following hold.

1. (The Hales–Jewett theorem) There is a natural number $n$ such that for every $r$-coloring of $A^{\{1, \dots, n\}}$ there is a monochromatic combinatorial line in $A^{\{1, \dots, n\}}$.
2. (Increasing the length) If a natural number $n$ has the property in (1), then so does every natural number $n' \ge n$.

In the proof we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5)–(Z7) from the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

세 줄 놓기 놀이를 생각해 봅시다. $3 \times 3$ 판에서는 두 사람이 비기는 일이 흔합니다. 판의 차원을 $3 \times 3 \times \cdots \times 3$으로 계속 늘리면 어떻게 될까요? 이 정리에 따르면 차원 $n$이 충분히 크면 모든 칸을 두 색으로 어떻게 채워도 한 색으로 된 줄이 생깁니다. 줄의 뜻을 조합적 직선으로 좁게 잡아도 그렇고, 색이 $r$개여도, 한 줄의 칸이 $|A|$개여도 그렇습니다. 커지는 것은 차원뿐입니다.

증명의 중심은 **색 초점**입니다. $A$에 글자 $b$를 하나 더한 $A'$을 생각합시다. 직선 여러 개가 $b$를 넣은 점 $f$에서 모두 만나고, 각 직선은 $f$를 뺀 나머지 점, 곧 $A$의 글자를 넣은 점에서 한 색이며, 그 색이 직선마다 다르다고 합시다. 이때 $f$의 색이 어느 직선의 색과 같으면 그 직선 전체가 한 색입니다. 그러니 $f$는 그 색들을 모두 피해야 합니다. 직선이 $r$개 모이면 피할 색이 남지 않습니다.

직선을 하나씩 늘리는 일은 귀납 가정이 합니다. 뒤쪽에 자리를 $m$개 더 붙이고, 뒤쪽 점 하나하나를 "앞쪽 점 전체의 색칠표"로 칠합니다. 이 색칠은 색이 엄청나게 많지만 글자는 $A$뿐이므로, 색의 개수가 얼마이든 쓸 수 있는 귀납 가정이 뒤쪽에서 한 색인 직선을 줍니다. 그래서 귀납 가정은 $r$ 하나가 아니라 모든 색의 개수에 대한 것이어야 합니다.

$A$가 유한집합이라는 가정은 원소의 개수에 대한 귀납에 쓰이고, $r$이 유한하다는 것은 색표의 개수를 유한하게 하는 데와 초점 묶음이 $r$개에서 끝나게 하는 데 쓰입니다.

## 증명

:::idea
$|A|$에 대한 귀납법을 쓰고, 귀납 명제에는 모든 $r$을 한꺼번에 넣는다. $A'$이 $A$에 $b$를 더한 것일 때, 한 색인 직선이 없으면 $b$에서 만나고 $A$ 위에서 서로 다른 색을 갖는 직선을 $s$개 얻는다는 것을 $s = 0, 1, \dots, r$에 대해 차례로 보인다.
:::

:::hint
직선 $L_1, \dots, L_s$가 모두 $L_i(b) = f$이고 $L_i(a)$($a \in A$)의 색이 $c_i$로 일정하며 $c_1, \dots, c_s$가 서로 다르다고 합시다. $f$의 색이 $c_1, \dots, c_s$ 가운데 하나이면 무엇을 얻습니까?
:::

:::hint
뒤쪽 점 $w \in A^{\{1, \dots, m\}}$의 새 색을, 앞쪽 점 $u$를 $u \frown w$의 색으로 보내는 함수로 정하세요. 이 색칠에서 한 색인 직선 $M$을 얻으면, $u \frown M(a)$의 색은 $a \in A$에 따라 달라지지 않습니다.
:::

:::hint
$f$의 새 색이 지금까지의 색과 모두 다르면 $L_i(x) \frown M(x)$와 $f \frown M(x)$를 생각하세요. 이 $s + 1$개의 직선은 $x = b$에서 어디로 갑니까?
:::

:::proof
이 증명에서 "직선의 (n)"은 [[combinatorial-line|조합적 직선]]의 (n)을 뜻한다. 공집합이 아닌 유한집합 $A$와 자연수 $r$, $n$에 대하여, $A^{\{1, \dots, n\}}$의 모든 $r$-색칠에 한 색인 조합적 직선이 있을 때 "$n$이 $(A, r)$에 충분하다"고 하자.

**(1)의 증명.** 자연수 $q$에 대한 다음 명제 $P(q)$를 [[mathematical-induction|수학적 귀납법]]으로 증명한다.

> $P(q)$: 원소를 $q$개 갖는 모든 집합 $A$와 **모든** 자연수 $r$에 대하여, $(A, r)$에 충분한 자연수 $n$이 있다.

**기초 단계 $P(1)$.** $A = \{a\}$이면 직선의 (3)에 의해 $A^{\{1\}}$에 조합적 직선이 있다. 정의역의 원소가 하나뿐이므로 그것은 어떤 색칠에 대해서도 한 색이다. 따라서 모든 $r$에서 $n = 1$이 $(A, r)$에 충분하다.

**귀납 단계.** $P(q)$가 참이라 하자. $A'$을 원소를 $q + 1$개 갖는 집합, $r$을 자연수, $C$를 원소를 $r$개 갖는 집합이라 하자. $A' \ne \emptyset$이므로 $b \in A'$을 하나 잡고 $A = A' - \{b\}$로 두면, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A$는 원소를 $q \ge 1$개 갖는다.

$n$이 자연수이고 $c : A'^{\{1, \dots, n\}} \to C$가 $r$-색칠이며 $s \ge 0$이 정수일 때, 다음을 $c$의 **$s$-초점 묶음**이라 하자. 점 $f \in A'^{\{1, \dots, n\}}$과 $A'^{\{1, \dots, n\}}$의 조합적 직선 $L_1, \dots, L_s$, 서로 다른 색 $c_1, \dots, c_s \in C$로서 $1 \le i \le s$인 모든 $i$에서
$$
\begin{gathered}
L_i(b) = f, \\
\text{모든 } a \in A \text{에서 } c(L_i(a)) = c_i
\end{gathered}
$$
인 것이다. $s = 0$이면 점 $f$ 하나로 된 묶음이다. $0 \le s \le r$인 정수 $s$에 대하여 다음을 보인다.

> $(F_s)$: 자연수 $n$이 있어, 모든 $r$-색칠 $c : A'^{\{1, \dots, n\}} \to C$에 대하여 한 색인 조합적 직선이 있거나 $s$-초점 묶음이 있다.

**$(F_0)$.** $n = 1$로 두고, 모든 좌표가 $b$인 점을 $f$로 잡으면 $0$-초점 묶음이다.

**$(F_s)$에서 $(F_{s+1})$로.** $0 \le s < r$이고 $(F_s)$가 참이라 하고, 그 $n$을 잡자. $X = A'^{\{1, \dots, n\}}$이라 하고 $D = C^X$을 $X$에서 $C$로의 함수 전체의 집합이라 하자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $X$는 유한집합이고 $D$는 원소를 $r^{|X|}$개 갖는 유한집합이다. $r^{|X|}$은 자연수이므로([[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (iv)) $P(q)$를 집합 $A$와 색의 개수 $r^{|X|}$에 쓸 수 있고, $(A, r^{|X|})$에 충분한 자연수 $m$이 있다. $n + m$이 $(F_{s+1})$의 수임을 보인다.

$c : A'^{\{1, \dots, n+m\}} \to C$를 $r$-색칠이라 하자. $w \in A^{\{1, \dots, m\}}$은 공역을 $A'$으로 선언하면 $A'^{\{1, \dots, m\}}$의 점이므로, $u \in X$에 $c(u \frown w)$를 대응시키는 함수 $\hat{c}(w) \in D$가 정해진다. 이렇게 정한 $\hat{c} : A^{\{1, \dots, m\}} \to D$는 $r^{|X|}$-색칠이므로, $m$의 선택에 의해 $\hat{c}$에 대하여 한 색인 $A^{\{1, \dots, m\}}$의 조합적 직선 $M$이 있다. $A \ne \emptyset$이므로 $\hat{c}(M(a))$($a \in A$)의 공통의 값 $c^{\ast} \in D$가 있고, $D$의 정의에 의해 다음 등식이 성립한다. 이 등식을 $(\star)$로 부른다.
$$
\begin{gathered}
\text{모든 } u \in X,\ a \in A \text{에서} \\
c(u \frown M(a)) = c^{\ast}(u)
\end{gathered}
$$
직선의 (4)에 의해 $A'^{\{1, \dots, m\}}$의 조합적 직선 $M'$으로서 모든 $a \in A$에서 $M'(a) = M(a)$인 것이 있다. $c^{\ast} : X \to C$는 $X = A'^{\{1, \dots, n\}}$의 $r$-색칠이므로, $n$의 선택에 의해 $c^{\ast}$에 대하여 다음 (가), (나) 가운데 하나가 성립한다.

(가) $c^{\ast}$에 대하여 한 색인 $X$의 조합적 직선 $L$이 있다. $a_0 \in A$를 하나 잡는다. 직선의 (5)에 의해 $x \in A'$을 $L(x) \frown M'(a_0)$으로 보내는 함수는 $A'^{\{1, \dots, n+m\}}$의 조합적 직선이고, $M'(a_0) = M(a_0)$이므로 $(\star)$에 의해 그 점의 색은 $c^{\ast}(L(x))$이다. 이 색은 $x$에 따라 달라지지 않으므로 $c$에 대하여 한 색인 조합적 직선을 얻는다.

(나) $c^{\ast}$의 $s$-초점 묶음 $f$, $L_1, \dots, L_s$, $c_1, \dots, c_s$가 있다. 두 경우로 나눈다.

(나-1) $1 \le i \le s$인 어떤 $i$에서 $c^{\ast}(f) = c_i$인 경우. $a \in A$이면 $c^{\ast}(L_i(a)) = c_i$이고, $c^{\ast}(L_i(b)) = c^{\ast}(f) = c_i$이다. $A' = A \cup \{b\}$이므로 $L_i$는 $c^{\ast}$에 대하여 한 색인 조합적 직선이고, (가)에 의해 $c$에 대하여 한 색인 조합적 직선이 있다.

(나-2) $1 \le i \le s$인 모든 $i$에서 $c^{\ast}(f) \ne c_i$인 경우($s = 0$이면 늘 이 경우이다). $c_{s+1} = c^{\ast}(f)$로 두면 $c_1, \dots, c_{s+1}$은 서로 다르다. $x \in A'$에 대하여
$$
\begin{aligned}
\hat{L}_i(x) &= L_i(x) \frown M'(x) \\
&\qquad (1 \le i \le s), \\
\hat{L}_{s+1}(x) &= f \frown M'(x)
\end{aligned}
$$
로 두자. 직선의 (5)에 의해 $\hat{L}_1, \dots, \hat{L}_{s+1}$은 $A'^{\{1, \dots, n+m\}}$의 조합적 직선이다. $L_i(b) = f$이므로 이 직선들은 $x = b$에서 모두 같은 점 $\hat{f} = f \frown M'(b)$를 값으로 갖는다. $a \in A$이면 $M'(a) = M(a)$이므로 $(\star)$에 의해
$$
\begin{aligned}
c(\hat{L}_i(a)) &= c^{\ast}(L_i(a)) = c_i \\
&\qquad (1 \le i \le s), \\
c(\hat{L}_{s+1}(a)) &= c^{\ast}(f) = c_{s+1}
\end{aligned}
$$
이다. 따라서 $\hat{f}$, $\hat{L}_1, \dots, \hat{L}_{s+1}$, $c_1, \dots, c_{s+1}$은 $c$의 $(s+1)$-초점 묶음이다.

어느 경우에나 $c$에 대하여 한 색인 조합적 직선이나 $(s+1)$-초점 묶음이 있으므로 $(F_{s+1})$이 성립한다.

**귀납 단계의 끝.** $(F_0)$에서 시작해 위의 단계를 $r$번 쓰면 $(F_r)$을 얻는다. 곧 "$s \le r$이면 $(F_s)$"를 $s \ge 0$에 대한 수학적 귀납법으로 증명한 것이다. $(F_r)$의 $n$이 $(A', r)$에 충분함을 보이자. $C$는 원소를 $r$개 갖는 아무 집합이었고, 원소를 $r$개 갖는 두 집합 사이에는 전단사가 있어([[finite-set|유한집합]]의 (F5)) 색을 전단사로 바꾸어도 직선이 한 색인지는 달라지지 않으므로, 이 $C$로의 색칠만 보면 된다.

$c : A'^{\{1, \dots, n\}} \to C$를 $r$-색칠이라 하고, 한 색인 조합적 직선이 없다고 하자. 그러면 $r$-초점 묶음 $f$, $L_1, \dots, L_r$, $c_1, \dots, c_r$이 있다. $c_1, \dots, c_r$은 서로 다르므로 $i$를 $c_i$로 보내는 함수 $\{1, \dots, r\} \to C$는 단사이고, [[image-of-finite-set|유한집합의 상]]의 2에 의해 그 상은 원소를 $r$개 갖는 $C$의 부분집합이다. [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 그 상은 $C$이다. 따라서 $c(f) = c_i$인 $i$가 있다. $a \in A$에서 $c(L_i(a)) = c_i$이고 $c(L_i(b)) = c(f) = c_i$이므로 $L_i$는 한 색이 되어 어긋난다. 그러므로 $n$은 $(A', r)$에 충분하고, $A'$과 $r$은 아무것이나 잡았으므로 $P(q + 1)$이 성립한다.

$A$가 공집합이 아닌 유한집합이면 $|A|$는 자연수이므로 $P(|A|)$에서 (1)을 얻는다.

**(2)의 증명.** $n' = n$이면 보일 것이 없다. $n' > n$이면 $m = n' - n$은 자연수이다. $w \in A^{\{1, \dots, m\}}$을 하나 잡는다(모든 좌표가 $A$의 한 원소인 점이 있다). $c$가 $A^{\{1, \dots, n'\}}$의 $r$-색칠이면 $u$를 $c(u \frown w)$로 보내는 함수는 $A^{\{1, \dots, n\}}$의 $r$-색칠이므로, 이에 대하여 한 색인 조합적 직선 $L$이 있다. 직선의 (5)에 의해 $a$를 $L(a) \frown w$로 보내는 함수는 $A^{\{1, \dots, n'\}}$의 조합적 직선이고, $c$에 대하여 한 색이다.
:::

## 예시와 반례

:::example[글자가 둘일 때의 길이 $r$]
$A = \{0, 1\}$이면 $n = r$이 (1)의 성질을 갖는다는 것을 바로 볼 수 있습니다. $0 \le j \le r$인 정수 $j$마다 앞의 $j$자리가 $1$이고 나머지가 $0$인 점 $u_j \in A^{\{1, \dots, r\}}$을 잡습니다. 점이 $r + 1$개이고 색이 $r$개이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 색이 같은 $u_j$, $u_k$($j < k$)가 있습니다. 두 점은 $j < i \le k$인 자리에서만 다르고, 그 자리에서 $u_j$는 $0$, $u_k$는 $1$입니다. 따라서 둘은 이 자리들이 움직이는 조합적 직선 위의 두 점 전부이고, 이 직선은 한 색입니다.

길이를 줄일 수는 없습니다. $n < r$이면 점 $u$의 색을 $u$에 나오는 $1$의 개수로 정합니다. 나올 수 있는 값은 $0, 1, \dots, n$으로 $n + 1 \le r$개이므로 이것을 $r$-색칠로 볼 수 있습니다. 조합적 직선 위의 두 점은 $1$의 개수가 움직이는 자리의 개수만큼 다르므로 한 색인 직선이 없습니다.
:::

:::example[$r = 2$일 때 초점 묶음이 자라는 모습]
$A = \{0\}$, $b = 1$, $A' = \{0, 1\}$, $r = 2$일 때 증명을 따라가 봅시다. $A$의 원소가 하나이므로 귀납 가정이 주는 $m$은 늘 $1$로 잡을 수 있고 $M(0) = (0)$, $M'(x) = (x)$입니다. $(F_0)$은 $n = 1$, $f = (1)$입니다. 다음 단계에서는 $f \frown M'(x) = (1, x)$로 직선 하나와 새 초점 $(1, 1)$을 얻고, 그다음 단계에서는
$$
\begin{gathered}
(1, x) \frown (x) = (1, x, x), \\
(1, 1) \frown (x) = (1, 1, x)
\end{gathered}
$$
의 두 직선과 초점 $(1, 1, 1)$을 얻습니다. 두 직선의 다른 끝 $(1, 0, 0)$과 $(1, 1, 0)$의 색이 다르면 $(1, 1, 1)$의 색은 둘 가운데 하나와 같으므로 한 직선이 한 색입니다. 두 색이 같으면 $(1, \ast, 0)$이 한 색입니다. 이 길이 주는 길이는 $3$이고, 앞의 예시에 따르면 길이 $2$로도 충분합니다. 증명이 주는 $n$은 가장 작은 것이 아닐 수 있습니다.
:::

:::counterexample[$3 \times 3$ 칸에는 모자란 길이 $2$]
$A = \{1, 2, 3\}$, $r = 2$일 때 $n = 2$는 (1)의 성질을 갖지 않습니다. $3 \times 3$ 칸에서 $(1, 3)$, $(2, 2)$, $(3, 1)$을 검은색, 나머지 여섯 칸을 흰색으로 칠합니다. [[combinatorial-line|조합적 직선]]의 (6)에 의해 조합적 직선은 $4^2 - 3^2 = 7$개이고, 세 가로줄과 세 세로줄, 대각선 $(1, 1)$, $(2, 2)$, $(3, 3)$입니다. 가로줄과 세로줄에는 검은 칸이 하나씩 있고, 대각선에는 검은 칸 $(2, 2)$가 하나 있습니다. 따라서 한 색인 조합적 직선이 없습니다.
:::

## 역사

이 정리에서 필요한 길이의 상한에 관해서는 셸라흐(Shelah)의 원시 재귀 상한이 알려져 있습니다. Conlon, Fox, Sudakov 의 개관은 이것을 "Shelah’s famous primitive recursive bound for the Hales–Jewett theorem"이라 부릅니다(p.31). 이 사이트는 그 상한을 증명하지 않습니다.

## 확인 질문

:::check[귀납 가정에 색의 개수를 고정하면 어디가 막히는가?]
$(F_s)$에서 $(F_{s+1})$로 가는 단계가 막힙니다. 거기서는 $A$에 대한 귀납 가정을 $r$색이 아니라 $r^{|X|}$색인 색칠 $\hat{c}$에 씁니다. 예를 들어 $|A'| = 3$, $r = 2$이고 첫 단계의 $n = 1$이면 $|X| = 3$이므로 이미 $2^3 = 8$색에 대한 귀납 가정이 필요합니다. 그래서 $P(q)$는 모든 $r$에 대한 명제로 두었습니다.
:::

:::check[색이 하나일 때 $(F_1)$은 무엇을 말하는가?]
$r = 1$이면 $C$의 원소가 하나이므로 모든 조합적 직선이 한 색이고, (1)은 $n = 1$로 성립합니다. 증명의 길을 따라가면, $(F_1)$에서 묶음이 나온 경우에 그 직선 $L_1$은 $A$ 위에서 색 $c_1$이고 초점의 색도 $c_1$일 수밖에 없으므로 $L_1$이 한 색이라는 결론에 이릅니다.
:::
