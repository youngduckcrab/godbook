---
title: 순환 자리옮김과 순환 부호
title_en: Cyclic Shift and Cyclic Code
aliases: [순환 자리옮김, 순환 부호, 이진 순환 부호, cyclic shift, cyclic code, binary cyclic code]
kind: definition
proof: full
field: information-theory
msc: ["94B15"]
level: undergrad
summary: 단어의 좌표를 한 자리씩 오른쪽으로 옮기고 마지막 좌표를 맨 앞으로 보내는 사상을 순환 자리옮김이라 하고, 이 사상으로 옮겨도 다시 부호어인 선형 부호를 순환 부호라 한다. 순환 자리옮김은 해밍 무게와 해밍 거리를 지키는 선형 동형사상이고, 선형 부호가 순환 부호인지는 자리옮김 한 번으로 판정되며, 영부호, 전체 공간, 반복 부호, 합이 0 인 부호는 순환 부호이다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, image-and-preimage, inverse-function, bijective-iff-inverse-is-a-function, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, ring, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, block-code-examples, linear-code, linear-code-examples]
sources:
  - ref: judson-abstract-algebra
    loc: "22.2절 Polynomial Codes, p.282 (정의와 Example 22.14); 22.4절 Exercise 10, p.289"
    checked: original
    note: "출처는 22.2절에서 이진 (n, k)-블록 부호의 부호화 함수 ϕ 에 대하여, 부호어 (a_1, a_2, …, a_n) 이 있을 때마다 (a_n, a_1, a_2, …, a_{n−1}) 도 부호어이면 그 블록 부호를 cyclic code 라 한다. 출처의 정의는 이진 블록 부호에 대한 것이고 선형이라는 조건을 넣지 않는다. 이 항목은 아무 유한체 위의 선형 부호에 대하여 같은 자리옮김으로 정의하고, 이름은 '순환 부호'와 '순환 자리옮김'을 쓴다. 자리옮김의 방향(마지막 좌표가 맨 앞으로 온다)은 출처의 정의와 같다. (1)–(3)은 이 항목이 증명한다. Example 22.14 는 두 (6, 3)-선형 부호 가운데 세 비트를 두 번 되풀이하는 선형 부호(행렬 G₁)는 순환 부호이고, 행렬 G₂ 의 선형 부호는 101101 이 부호어인데 011011 이 부호어가 아니어서 순환 부호가 아니라고 한다. 출처의 정의의 방향으로 101101 을 옮기면 110110 이고 011011 은 반대 방향으로 옮긴 단어이다. 두 단어 모두 G₂ 의 선형 부호에 없으므로 결론은 같다((2)에 의해 두 방향 가운데 하나로 판정해도 된다). Exercise 10 은 R_n 의 아이디얼 ⟨t + 1⟩ 이 짝수 패리티 부호임을 보이게 하므로, 짝수 패리티 부호가 순환 부호라는 (3)의 (iii)의 이진의 경우와 예시 '두 단어가 생성하는 길이 3인 이진 순환 부호'(그 C 는 U_3 이다)는 이 연습문제와 같은 대상을 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
[[field|체]] $F$의 원소 $0$, $1$, 합과 곱은 [[ring|환]]의 표기이다. $F^n$, 좌표 $x_k$, $x = (x_1, \dots, x_n)$, 영벡터 $0$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 것이고, 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것, 선형사상과 동형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것, 유한체와 부호어는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것, 선형 부호와 이진 선형 부호는 [[linear-code|선형 부호]]의 것이며, 반복 부호 $R_n$과 합이 $0$인 부호 $U_n$은 [[block-code-examples|블록 부호의 예]]의 (2), (3)의 것이다. 함수 $f$에 의한 부분집합 $S$의 상 $f(S)$는 [[image-and-preimage|상과 역상]]의 것, 역함수 $f^{-1}$은 [[inverse-function|역관계와 역함수]]의 것이다.

**순환 자리옮김.** $F$가 체이고 $n$이 자연수라 하자. $x \in F^n$에 대하여
$$
\begin{aligned}
(\operatorname{cyc} x)_1 &= x_n, \\
(\operatorname{cyc} x)_k &= x_{k-1} \quad (2 \le k \le n)
\end{aligned}
$$
인 $F^n$의 원소, 곧 $\operatorname{cyc}(x_1, x_2, \dots, x_n) = (x_n, x_1, \dots, x_{n-1})$을 대응시키는 함수 $\operatorname{cyc} : F^n \to F^n$을 $F^n$의 **순환 자리옮김**(cyclic shift)이라 한다. $n = 1$이면 $\operatorname{cyc}$는 항등함수이다.

**순환 부호.** $F$가 유한체이고 $n$이 자연수라 하자. $F$ 위의 길이 $n$인 선형 부호 $C$가 **순환 부호**(cyclic code)인 것은 정확히 모든 $c \in C$에서 $\operatorname{cyc} c \in C$일 때, 곧 $\operatorname{cyc}(C) \subseteq C$일 때이다. $F = \mathbb{Z}_2$일 때 순환 부호를 **이진 순환 부호**(binary cyclic code)라 한다.

다음이 성립한다. 아래에서 $F$는 체, $n$은 자연수이고 $x, y \in F^n$이다.

1. (순환 자리옮김의 성질)
   - (i) $\operatorname{cyc} : F^n \to F^n$은 선형사상이다.
   - (ii) $(\operatorname{cyc}^{-} x)_k = x_{k+1}$ ($1 \le k \le n - 1$), $(\operatorname{cyc}^{-} x)_n = x_1$인 원소 $\operatorname{cyc}^{-} x$, 곧 $(x_2, \dots, x_n, x_1)$을 $x$에 대응시키는 함수를 $\operatorname{cyc}^{-} : F^n \to F^n$이라 하면, $\operatorname{cyc} \circ \operatorname{cyc}^{-}$과 $\operatorname{cyc}^{-} \circ \operatorname{cyc}$은 $F^n$의 항등함수이다. 따라서 $\operatorname{cyc}$는 동형사상이고 그 역함수는 $\operatorname{cyc}^{-1} = \operatorname{cyc}^{-}$이다.
   - (iii) $\operatorname{wt}(\operatorname{cyc} x) = \operatorname{wt}(x)$이고 $d_{\mathrm{H}}(\operatorname{cyc} x, \operatorname{cyc} y) = d_{\mathrm{H}}(x, y)$이다.
2. (판정) $F$가 유한체이고 $C$가 $F$ 위의 길이 $n$인 선형 부호라 하자. 다음 셋은 서로 같다.
   - (가) $C$는 순환 부호이다. 곧 $\operatorname{cyc}(C) \subseteq C$이다.
   - (나) $\operatorname{cyc}(C) = C$이다.
   - (다) 모든 $c \in C$에서 $\operatorname{cyc}^{-1} c \in C$이다.
3. (예) $F$가 유한체이면 다음은 $F$ 위의 길이 $n$인 순환 부호이다.
   - (i) $\{0\}$과 $F^n$.
   - (ii) 반복 부호 $R_n$.
   - (iii) $n \ge 2$일 때 합이 $0$인 부호 $U_n$.
:::

:::english
**Cyclic shift.** Let $F$ be a field and $n$ a natural number. The map $\operatorname{cyc} : F^n \to F^n$, $\operatorname{cyc}(x_1, x_2, \dots, x_n) = (x_n, x_1, \dots, x_{n-1})$, is called the **cyclic shift** of $F^n$. For $n = 1$ it is the identity.

**Cyclic code.** Let $F$ be a finite field. A linear code $C$ of length $n$ over $F$ is called a **cyclic code** if $\operatorname{cyc} c \in C$ for every $c \in C$, i.e. $\operatorname{cyc}(C) \subseteq C$. For $F = \mathbb{Z}_2$ it is called a **binary cyclic code**.

Below $F$ is a field, $n$ a natural number and $x, y \in F^n$.

1. (Properties of the cyclic shift) (i) $\operatorname{cyc}$ is linear. (ii) With $\operatorname{cyc}^{-}(x_1, \dots, x_n) = (x_2, \dots, x_n, x_1)$, both $\operatorname{cyc} \circ \operatorname{cyc}^{-}$ and $\operatorname{cyc}^{-} \circ \operatorname{cyc}$ are the identity of $F^n$; hence $\operatorname{cyc}$ is an isomorphism with inverse $\operatorname{cyc}^{-1} = \operatorname{cyc}^{-}$. (iii) $\operatorname{wt}(\operatorname{cyc} x) = \operatorname{wt}(x)$ and $d_{\mathrm{H}}(\operatorname{cyc} x, \operatorname{cyc} y) = d_{\mathrm{H}}(x, y)$.
2. (Criterion) For a linear code $C$ of length $n$ over a finite field $F$ the following are equivalent: (a) $C$ is cyclic, i.e. $\operatorname{cyc}(C) \subseteq C$; (b) $\operatorname{cyc}(C) = C$; (c) $\operatorname{cyc}^{-1} c \in C$ for every $c \in C$.
3. (Examples) Over a finite field $F$, the codes $\{0\}$, $F^n$, the repetition code $R_n$ and, for $n \ge 2$, the zero-sum code $U_n$ are cyclic codes of length $n$.
:::

## 직관

순환 자리옮김은 단어를 원 위에 늘어놓고 한 칸 돌리는 것입니다. 맨 끝 좌표가 맨 앞으로 오고 나머지는 한 칸씩 뒤로 밀립니다. 좌표를 다시 늘어놓기만 하므로 $0$이 아닌 좌표의 개수(해밍 무게)는 그대로이고, 두 단어를 함께 돌리면 다른 자리의 개수(해밍 거리)도 그대로입니다((1)의 (iii)).

순환 부호는 "돌려도 부호어"인 선형 부호입니다. 한 칸 돌리는 것에 닫혀 있으면 거꾸로 돌리는 것에도 닫혀 있으므로((2)), 정의에서는 한 방향만 확인하면 됩니다. 이 항목은 이것을 부호어의 개수로 보입니다. $\operatorname{cyc}$는 단사이므로 $\operatorname{cyc}(C)$는 $C$와 원소의 개수가 같고, $C$ 안에 들어 있으면 $C$ 전체입니다. 한 칸씩 $n$번 돌리면 제자리로 돌아온다는 것으로도 같은 결론을 얻을 수 있습니다.

## 증명

:::idea
(1)은 좌표마다 계산한다. $\operatorname{cyc}^{-}$이 양쪽 역함수이므로 전단사이다. 무게는 $0$이 아닌 좌표의 번호 집합이 한 칸 옮긴 번호 집합으로 바뀌는 것으로 센다. (2)는 유한집합에서 원소의 개수가 같은 부분집합은 전체라는 것으로 한다. (3)은 정의대로 확인한다.
:::

:::hint[1]
$\{k : (\operatorname{cyc} x)_k \ne 0\}$은 $\{i : x_i \ne 0\}$을 번호를 하나 늘리는(그리고 $n$을 $1$로 보내는) 함수로 옮긴 상이다.
:::

:::hint[2]
$\operatorname{cyc}(C) \subseteq C$이면 $|\operatorname{cyc}(C)| = |C|$이므로 $\operatorname{cyc}(C) = C$이다.
:::

:::proof
**(1)의 (i).** $x, y \in F^n$이고 $\alpha \in F$라 하자. $2 \le k \le n$이면 $(\operatorname{cyc}(x + y))_k = (x + y)_{k-1} = x_{k-1} + y_{k-1} = (\operatorname{cyc} x)_k + (\operatorname{cyc} y)_k$이고, $k = 1$이면 $(\operatorname{cyc}(x + y))_1 = x_n + y_n = (\operatorname{cyc} x)_1 + (\operatorname{cyc} y)_1$이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (i)에 의해 $\operatorname{cyc}(x + y) = \operatorname{cyc} x + \operatorname{cyc} y$이다. 같은 계산으로 $\operatorname{cyc}(\alpha x) = \alpha \operatorname{cyc} x$이다.

**(1)의 (ii).** 먼저 $n \ge 2$라 하자. $x \in F^n$이고 $z = \operatorname{cyc}^{-} x$라 하면 $(\operatorname{cyc} z)_1 = z_n = x_1$이고, $2 \le k \le n$이면 $k - 1 \le n - 1$이므로 $(\operatorname{cyc} z)_k = z_{k-1} = x_k$이다. 따라서 $\operatorname{cyc}(\operatorname{cyc}^{-} x) = x$이다. 또 $w = \operatorname{cyc} x$라 하면 $1 \le k \le n - 1$에서 $k + 1 \ge 2$이므로 $(\operatorname{cyc}^{-} w)_k = w_{k+1} = x_k$이고, $(\operatorname{cyc}^{-} w)_n = w_1 = x_n$이다. 따라서 $\operatorname{cyc}^{-}(\operatorname{cyc} x) = x$이다. $n = 1$이면 정의에 의해 $(\operatorname{cyc} x)_1 = x_1$이고 $(\operatorname{cyc}^{-} x)_1 = x_1$이므로 두 함수 모두 항등함수이다.

$\operatorname{cyc} x = \operatorname{cyc} y$이면 $x = \operatorname{cyc}^{-}(\operatorname{cyc} x) = \operatorname{cyc}^{-}(\operatorname{cyc} y) = y$이므로 $\operatorname{cyc}$는 단사이고, 모든 $x$가 $x = \operatorname{cyc}(\operatorname{cyc}^{-} x)$이므로 전사이다. 따라서 $\operatorname{cyc}$는 전단사인 선형사상, 곧 동형사상이고, [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역함수 $\operatorname{cyc}^{-1}$이 있다. [[inverse-function|역관계와 역함수]]의 두 등식을 쓰면 $\operatorname{cyc}^{-1} = \operatorname{cyc}^{-1} \circ (\operatorname{cyc} \circ \operatorname{cyc}^{-}) = (\operatorname{cyc}^{-1} \circ \operatorname{cyc}) \circ \operatorname{cyc}^{-} = \operatorname{cyc}^{-}$이다.

**(1)의 (iii).** $N = \{1, \dots, n\}$으로 두고, $1 \le i \le n - 1$이면 $\tau(i) = i + 1$, $\tau(n) = 1$인 함수 $\tau : N \to N$을 생각한다. 서로 다른 두 번호의 $\tau$ 값은 다르므로 $\tau$는 단사이다. 정의에 의해 모든 $i \in N$에서 $(\operatorname{cyc} x)_{\tau(i)} = x_i$이다. $S = \{i \in N : x_i \ne 0\}$, $S' = \{k \in N : (\operatorname{cyc} x)_k \ne 0\}$이라 하자. $i \in S$이면 $(\operatorname{cyc} x)_{\tau(i)} = x_i \ne 0$이므로 $\tau(i) \in S'$이다. 거꾸로 $k \in S'$이면 $k = 1$일 때 $k = \tau(n)$, $k \ge 2$일 때 $k = \tau(k - 1)$이고, 그 번호 $i$에서 $x_i = (\operatorname{cyc} x)_k \ne 0$이므로 $i \in S$이다. 따라서 $S' = \tau(S)$이고, [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|S'| = |S|$, 곧 $\operatorname{wt}(\operatorname{cyc} x) = \operatorname{wt}(x)$이다. [[hamming-weight|해밍 무게]]의 (1)과 (i)의 선형성에 의해
$$
\begin{aligned}
&d_{\mathrm{H}}(\operatorname{cyc} x, \operatorname{cyc} y) \\
&\quad = \operatorname{wt}(\operatorname{cyc} x - \operatorname{cyc} y) \\
&\quad = \operatorname{wt}(\operatorname{cyc}(x - y)) \\
&\quad = \operatorname{wt}(x - y) = d_{\mathrm{H}}(x, y)
\end{aligned}
$$
이다.

**(2).** (가)이면 (나): [[linear-code|선형 부호]]의 (1)의 (iii)에 의해 $C$는 유한집합이다. (1)의 (ii)에 의해 $\operatorname{cyc}$는 단사이므로 유한집합의 상의 (2)에 의해 $|\operatorname{cyc}(C)| = |C|$이다. $\operatorname{cyc}(C) \subseteq C$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\operatorname{cyc}(C) = C$이다.

(나)이면 (다): $c \in C$이면 $c \in \operatorname{cyc}(C)$이므로 $c = \operatorname{cyc} c'$인 $c' \in C$가 있고, $\operatorname{cyc}^{-1} c = c' \in C$이다.

(다)이면 (가): (다)는 $\operatorname{cyc}^{-1}(C) \subseteq C$라는 것이다. (1)의 (ii)에 의해 $\operatorname{cyc}^{-1}$도 단사이므로 (가)이면 (나)를 보인 논법을 $\operatorname{cyc}^{-1}$에 쓰면 $\operatorname{cyc}^{-1}(C) = C$이다. $c \in C$이면 $c = \operatorname{cyc}^{-1} c''$인 $c'' \in C$가 있고, $\operatorname{cyc} c = \operatorname{cyc}(\operatorname{cyc}^{-1} c'') = c'' \in C$이다.

**(3).** 선형 부호의 (4)에 의해 $\{0\}$과 $F^n$은 선형 부호이고, (1)의 (i)과 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $\operatorname{cyc} 0 = 0$이므로 $\operatorname{cyc}(\{0\}) \subseteq \{0\}$이다. $\operatorname{cyc}(F^n) \subseteq F^n$은 당연하다. [[linear-code-examples|선형 부호의 예]]의 (1)의 (i), (ii)에 의해 $R_n$과 ($n \ge 2$일 때) $U_n$은 선형 부호이다.

$x \in R_n$이면 모든 $i$에서 $x_i = x_1$이다. 그러면 $(\operatorname{cyc} x)_1 = x_n = x_1$이고 $2 \le k \le n$에서 $(\operatorname{cyc} x)_k = x_{k-1} = x_1$이므로, $\operatorname{cyc} x$의 모든 좌표가 $(\operatorname{cyc} x)_1$과 같고 $\operatorname{cyc} x \in R_n$이다.

$n \ge 2$이고 $x \in U_n$이라 하자. [[finite-sums-in-a-ring|환의 유한 합]]의 (2)(첫 항 떼기), (3), (5)($t = 1$)와 덧셈의 교환법칙, (2)(끝항 떼기)에 의해
$$
\begin{aligned}
\sum_{k=1}^{n} (\operatorname{cyc} x)_k &= x_n + \sum_{k=2}^{n} x_{k-1} \\
&= x_n + \sum_{k=1}^{n-1} x_k \\
&= \sum_{k=1}^{n} x_k = 0
\end{aligned}
$$
이므로 $\operatorname{cyc} x \in U_n$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[두 단어가 생성하는 길이 3인 이진 순환 부호]
$F = \mathbb{Z}_2$, $n = 3$에서 $110$과 $011$이 생성하는 선형 부호는 $C = \{000, 110, 011, 101\}$입니다. 차례로 돌리면
$$
\begin{aligned}
\operatorname{cyc}(110) &= 011, \\
\operatorname{cyc}(011) &= 101, \\
\operatorname{cyc}(101) &= 110
\end{aligned}
$$
이고 $\operatorname{cyc}(000) = 000$이므로 $C$는 순환 부호입니다. 이 $C$는 합이 $0$인 부호 $U_3$이어서 (3)의 (iii)과도 맞습니다.
:::

:::counterexample[원소가 셋인 체에서는 순환 부호가 아닌 같은 꼴의 생성]
$F = \mathbb{Z}_3$, $n = 3$에서 $110$과 $011$이 생성하는 선형 부호 $C$는 순환 부호가 아닙니다. $\operatorname{cyc}(011) = 101$인데, $101 = a \cdot 110 + b \cdot 011 = (a, a + b, b)$라면 $a = 1$, $b = 1$이고 둘째 좌표가 $a + b = 2 \ne 0$이어서 맞지 않기 때문입니다. 같은 모양의 생성 단어라도 체가 바뀌면 순환 부호인지가 달라질 수 있습니다.
:::

:::counterexample[자리옮김에 닫혀 있지만 선형이 아닌 블록 부호]
$F = \mathbb{Z}_2$, $n = 3$에서 무게가 $1$인 단어 전체 $B = \{100, 010, 001\}$은 $\operatorname{cyc}(B) = B$이지만 영벡터를 갖지 않으므로 선형 부호가 아니고, 따라서 이 사이트의 뜻에서 순환 부호가 아닙니다. 순환 부호의 정의는 선형 부호에만 씁니다.
:::

## 확인 질문

:::check[길이 1인 선형 부호는 모두 순환 부호인가?]
그렇습니다. $n = 1$이면 $\operatorname{cyc}$가 항등함수이므로 모든 선형 부호 $C$에서 $\operatorname{cyc}(C) = C$입니다.
:::

:::check[$\mathbb{Z}_2^4$에서 $1010$을 품는 가장 작은 순환 부호는 무엇인가?]
순환 부호는 $1010$과 $\operatorname{cyc}(1010) = 0101$을 품으므로 이 둘이 생성하는 $\{0000, 1010, 0101, 1111\}$을 품습니다. 이 집합은 선형 부호이고, $\operatorname{cyc}(1111) = 1111$, $\operatorname{cyc}(0101) = 1010$이므로 순환 부호입니다. 따라서 이것이 가장 작은 것입니다.
:::
