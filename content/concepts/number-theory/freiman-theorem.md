---
title: 프라이만 정리
title_en: Freiman's Theorem
aliases: [정수의 프라이만 정리, 프라이만의 정리, Freiman theorem, Freiman's theorem for the integers]
kind: theorem
field: number-theory
msc: ["11P70", "11B13", "11B30"]
level: undergrad
summary: 정수의 유한집합을 자기 자신과 더한 집합의 크기가 원래의 K 배 이하이면, 그 집합은 차원과 상대적인 크기가 K 만으로 눌리는 일반화 등차수열에 들어간다. 모형 보조정리, 보고류보프의 보조정리, 보어 집합 속의 등차수열, 덮기 보조정리를 차례로 써서 증명하고 상수를 식으로 적는다.
requires: [set, subset, finite-set, subset-of-finite-set, power-of-a-real-number, square-root-exists, floor-function, prime-number, bertrand-postulate, integers-modulo-n, sumset, iterated-sumset, plunnecke-ruzsa-inequality, ruzsa-covering-lemma, freiman-homomorphism, generalized-arithmetic-progression, bohr-set, bogolyubov-lemma, progression-in-a-bohr-set, ruzsa-modelling-lemma]
proof: full
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, 정수의 프라이만 정리의 진술, p. 1; Theorem 1.1, p. 2; 정수의 경우의 증명 개요 Step 1–4, p. 3"
    checked: original
    note: "이 항목의 증명은 출처의 개요와 같은 네 단계이다. 출처는 둘째 단계에서 더 큰 보어 집합을 찾고 넷째 단계를 더 경제적으로 하는 데에 창의 정리와 창의 덮기 방법을 써서 더 나은 상수를 얻는다. 이 항목은 큰 스펙트럼 전체와 루자의 덮기 보조정리를 쓰므로 차원의 상한이 K 의 거듭제곱을 지수로 갖는 훨씬 큰 수이다. 상수의 식은 이 항목에서 계산한 것이다. 출처의 진술은 A 를 담는 등차수열이 겹침 없다고 하지만, 이 항목은 그것을 주장하지 않는다. 출처의 본문은 일반 아벨군의 정리를 다룬다."
  - ref: sanders-structure-of-set-addition
    loc: "Theorem 1.3 과 그 다음 문단, p. 3; 6절, Proposition 6.1 과 그 뒤의 설명, p. 14"
    checked: original
    note: "보고류보프의 결과를 프라이만 정리의 증명에 들여온 것이 루자라는 것과, 두 사람이 A 를 네 번 더한 집합 안에서 차원이 낮은 보어 집합을 찾는다는 것을 적은 곳이다. 3쪽은 이 정리를 프라이만이 비틀림이 없는 군에서 처음 증명했고 루자가 더 나은 상수의 새 증명을 주었다고 적는다."
  - ref: green-finite-field-models
    loc: "10. Freiman's Theorem, Theorem 10.7 과 그 다음의 Remark, p. 22"
    checked: original
    note: "Green 과 Ruzsa 의 일반 아벨군의 정리를 진술하고, 부분군과 일반화 등차수열의 합으로 담는다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$A$가 $\mathbb{Z}$의 공집합이 아닌 [[finite-set|유한]] 부분집합이고 $K$가 실수이며
$$
|A + A| \le K|A|
$$
라 하자. $|A| \le |A + A|$이므로 $K \ge 1$이다. 덧셈집합과 $A^{+2,-2}$는 [[sumset|덧셈집합]]과 [[iterated-sumset|여러 겹 덧셈집합]], 일반화 등차수열과 그 차원, 길이, 겹침 없다는 말은 [[generalized-arithmetic-progression|일반화 등차수열]], 바닥 $\lfloor t \rfloor$는 [[floor-function|바닥 함수]]의 것이다.
$$
\begin{aligned}
k(K) &= \lfloor 256 K^{32} \rfloor, \\
c(K) &= \bigl(4k\sqrt{k}\bigr)^{k} \quad (k = k(K)), \\
d(K) &= k(K) + \lfloor K^5 c(K) \rfloor
\end{aligned}
$$
로 둔다. 이 세 수는 $K$만으로 정해지고 $A$에 따르지 않는다. 그러면 다음이 성립한다.

1. (안쪽의 등차수열) $A^{+2,-2}$는 차원이 $k(K)$이고 겹침 없으며 $|Q| > \frac{|A|}{c(K)}$인 일반화 등차수열 $Q$를 포함한다.
2. (프라이만 정리) $A$는 차원이 $d(K)$이고 길이의 곱 $L_1 L_2 \cdots L_{d(K)}$가
   $$
   2^{d(K)} K^4 |A|
   $$
   이하인 일반화 등차수열 $P$에 포함된다. 따라서 $|P| \le 2^{d(K)}K^4|A|$이다.

(2)의 $P$가 겹침 없다고는 주장하지 않는다.
:::

:::english
Let $A$ be a nonempty finite subset of $\mathbb{Z}$ and let $K$ be a real number with
$$
|A + A| \le K|A|.
$$
Since $|A| \le |A + A|$, one has $K \ge 1$. Sumsets and $A^{+2,-2}$ are as in the entries on sumsets and iterated sumsets; generalized arithmetic progressions, their dimension, lengths and properness are as in the entry on generalized arithmetic progressions; the floor $\lfloor t \rfloor$ is as in the entry on the floor function. Put
$$
\begin{aligned}
k(K) &= \lfloor 256 K^{32} \rfloor, \\
c(K) &= \bigl(4k\sqrt{k}\bigr)^{k} \quad (k = k(K)), \\
d(K) &= k(K) + \lfloor K^5 c(K) \rfloor.
\end{aligned}
$$
These three numbers are determined by $K$ alone and do not depend on $A$. Then the following hold.

1. (A progression inside) $A^{+2,-2}$ contains a proper generalized arithmetic progression $Q$ of dimension $k(K)$ with $|Q| > \frac{|A|}{c(K)}$.
2. (Freiman's theorem) $A$ is contained in a generalized arithmetic progression $P$ of dimension $d(K)$ whose product of lengths $L_1 L_2 \cdots L_{d(K)}$ is at most
   $$
   2^{d(K)} K^4 |A|.
   $$
   Hence $|P| \le 2^{d(K)}K^4|A|$.

It is not claimed that the progression $P$ in (2) is proper.
:::

## 직관

등차수열은 자기 자신과 더해도 두 배쯤으로만 커지고, 차원이 낮은 일반화 등차수열도 상수배로만 커집니다. 그런 집합에서 원소를 일부 빼도, 남은 것이 일정한 비율 이상이면 여전히 상수배로만 커집니다. 프라이만 정리는 이런 보기밖에 없다고 말합니다. 더한 집합이 작은 정수의 집합은 모두 차원이 낮고 크기가 비슷한 일반화 등차수열의 한 조각입니다.

"차원이 낮다"와 "크기가 비슷하다"의 뜻은 상수가 $K$에만 달려 있다는 것입니다. $A$의 원소가 백 개이든 백억 개이든 $K$가 같으면 같은 상수가 통합니다. 상수 자체는 터무니없이 큽니다. $K = 1$이어도 $k(K) = 256$이고 $c(K) = 2^{3584}$입니다. 그래서 정리는 구체적인 집합 하나에 대해서보다, $K$를 정해 두고 $|A|$를 얼마든지 크게 할 때 뜻이 있습니다.

증명은 네 번 자리를 옮깁니다. 정수의 집합을 순환군으로 접어 넣어 밀도가 일정 이상인 집합으로 만들고, 푸리에 해석으로 그 $B^{+2,-2}$ 안에서 보어 집합을 찾고, 격자의 짧은 벡터로 보어 집합 안에서 등차수열을 찾고, 그것을 정수로 되돌립니다. 이렇게 얻은 $Q$는 $A$가 아니라 $A^{+2,-2}$ 안에 있습니다. 마지막으로 $Q$의 평행이동 몇 개로 $A$를 덮고, 그 몇 개의 위치까지 공차로 삼아 하나의 일반화 등차수열로 묶습니다.

## 증명

:::idea
$A$의 큰 부분과 $8$-동형인 모형을 $\mathbb{Z}_N$에서 찾아 보고류보프의 보조정리를 쓰고, 얻은 등차수열을 $2$-동형으로 정수에 되돌린 뒤 루자의 덮기 보조정리로 $A$를 덮습니다.
:::

:::hint
$N$은 $|A^{+8,-8}| < N \le 2|A^{+8,-8}|$인 소수로 잡습니다. 그러면 모형의 밀도가 $\frac{1}{16K^{16}}$ 이상입니다.
:::

:::hint
$A'$과 $B$ 사이의 $8$-동형은 $A'^{+2,-2}$와 $B^{+2,-2}$ 사이의 $2$-동형을 줍니다. $2$-동형은 겹침 없는 일반화 등차수열을 같은 길이의 겹침 없는 일반화 등차수열로 보냅니다.
:::

:::hint
$Q \subseteq A^{+2,-2}$이면 $A + Q \subseteq A^{+3,-2}$이므로 $|A + Q| \le K^5|A|$입니다. $|A|$를 $|Q|$로 바꾸어 덮기 보조정리를 쓰세요.
:::

:::proof
$n = |A|$, $k = k(K)$, $c = c(K)$로 쓴다. $K \ge 1$이므로 $k \ge 256$이다. [[plunnecke-ruzsa-inequality|플뤼네케–루자 부등식]]의 (2)에 의해 $0$ 이상인 모든 정수 $i$, $j$에서
$$
|A^{+i,-j}| \le K^{i+j} n
$$
이다. 이것을 (P)로 쓴다.

**(1)** (첫째 단계: 모형) $E = |A^{+8,-8}|$은 자연수이다. [[bertrand-postulate|베르트랑 공준]]의 (1)에 의해 $E < N \le 2E$인 소수 $N$이 있다. (P)에 의해 $N \le 2K^{16}n$이고, 여러 겹 덧셈집합의 (4)의 (iii)에 의해 $n = |A^{+1,-0}| \le E < N$이다. [[ruzsa-modelling-lemma|루자의 모형 보조정리]]의 (1)을 $s = 8$에 써서 $|A'| \ge \frac{n}{8}$인 $A' \subseteq A$와, $A'$에서 $B \subseteq \mathbb{Z}_N$ 위로의 $8$-동형을 얻는다. $n \ge 1$이므로 $A' \ne \emptyset$이고 $B \ne \emptyset$이다. $8$-동형은 단사이므로 $|B| = |A'|$이고, $B$의 밀도 $\alpha = \frac{|B|}{N}$에 대하여
$$
\alpha \ge \frac{n / 8}{2K^{16}n} = \frac{1}{16K^{16}}
$$
이다.

(둘째 단계: 보어 집합) [[bogolyubov-lemma|보고류보프의 보조정리]]에 의해 $|\Gamma| \le \frac{1}{\alpha^2} \le 256K^{32}$이고 $\operatorname{Bohr}(\Gamma, \frac{1}{4}) \subseteq B^{+2,-2}$인 유한집합 $\Gamma \subseteq \mathbb{Z}$가 있다. $|\Gamma|$는 정수이므로 $|\Gamma| \le k$이다.

(셋째 단계: 보어 집합 속의 등차수열) $N$이 소수이므로 [[progression-in-a-bohr-set|보어 집합 속의 일반화 등차수열]]의 (2)를 $\rho = \frac{1}{4}$에 쓸 수 있다. 차원이 $k$이고 겹침 없으며 $R \subseteq \operatorname{Bohr}(\Gamma, \frac{1}{4}) \subseteq B^{+2,-2}$이고
$$
|R| > \Bigl(\frac{1}{4k\sqrt{k}}\Bigr)^k N = \frac{N}{c}
$$
인 $\mathbb{Z}_N$의 일반화 등차수열 $R$가 있다.

(되돌리기) $8$-동형의 역함수는 $B$에서 $A'$ 위로의 $8$-동형이다([[freiman-homomorphism|프라이만 준동형]]의 (1)의 (ii)). 같은 항목의 (3)을 $k = l = 2$, $m = 2$로 읽어 쓰면 $B^{+2,-2}$에서 $A'^{+2,-2}$ 위로의 $2$-동형 $\psi$를 얻는다. $\psi$를 $R$로 제한한 것도 $2$-동형이다. $Q = \psi(R)$라 하자. 일반화 등차수열의 (5)에 의해 $Q$는 $R$와 차원과 길이가 같은 $\mathbb{Z}$의 겹침 없는 일반화 등차수열이고 $|Q| = |R|$이다. 또 $Q \subseteq A'^{+2,-2} \subseteq A^{+2,-2}$이다. $N > n$이므로
$$
|Q| = |R| > \frac{N}{c} > \frac{n}{c}
$$
이다.

**(2)** (넷째 단계: 덮기) (1)의 $Q$를 잡고 그 길이를 $L_1, \dots, L_k$라 하자. $Q$는 겹침 없으므로 $L_1 L_2 \cdots L_k = |Q|$이고, $Q \subseteq A^{+2,-2}$와 (P)에 의해 $|Q| \le K^4 n$이다. 또 $A + Q \subseteq A + A^{+2,-2} = A^{+3,-2}$이므로(여러 겹 덧셈집합의 (5)의 (i)) (P)에 의해
$$
|A + Q| \le K^5 n \le K^5 c\,|Q|
$$
이다. $Q \ne \emptyset$이므로 [[ruzsa-covering-lemma|루자의 덮기 보조정리]]의 (1)에 의해 $|T| \le K^5 c$이고
$$
A \subseteq T + Q + (-Q)
$$
인 $T \subseteq A$가 있다. $|T|$는 정수이므로 $t = |T|$라 할 때 $t \le \lfloor K^5 c \rfloor$이다.

(하나로 묶기) 일반화 등차수열의 (4)에 의해 $T$는 차원이 $t$이고 길이가 모두 $2$인 일반화 등차수열 $P_1$에 포함된다. 같은 항목의 (2)의 (ii)에 의해 $P_2 = Q + (-Q)$는 차원이 $k$이고 길이가 $2L_1 - 1, \dots, 2L_k - 1$인 일반화 등차수열이다. (3)에 의해 $P_1 + P_2$는 차원이 $t + k$이고 길이의 곱이
$$
\begin{aligned}
&2^t (2L_1 - 1) \cdots (2L_k - 1) \\
&\quad \le 2^{t + k} L_1 \cdots L_k = 2^{t + k}|Q| \\
&\quad \le 2^{t + k} K^4 n
\end{aligned}
$$
인 일반화 등차수열이고 $A \subseteq P_1 + P_2$이다. $t + k \le d(K)$이므로 (7)을 $d(K) - t - k$번 써서 길이 $1$을 덧붙이면, 같은 집합을 차원이 $d(K)$이고 길이의 곱이 같은 일반화 등차수열 $P$로 적을 수 있다. $2^{t + k} \le 2^{d(K)}$이므로 길이의 곱은 $2^{d(K)}K^4 n$ 이하이고, 일반화 등차수열의 (1)에 의해 $|P|$도 그렇다.
:::

## 예시와 반례

:::example[두 구간을 멀리 떼어 놓은 집합]
$n \ge 1$이고 $A = \{0, 1, \dots, n - 1\} \cup \{M, M + 1, \dots, M + n - 1\}$이며 $M \ge 2n - 1$이라 합시다. $|A| = 2n$이고 $A + A$는 길이가 $2n - 1$인 서로 만나지 않는 구간 세 개의 합집합이므로 $|A + A| = 3(2n - 1) < 3|A|$입니다. 정리는 $K = 3$에서 $A$를 담는 일반화 등차수열이 있고 그 차원과 상대적인 크기가 $n$과 $M$에 따르지 않는다고 말합니다. 실제로는 공차 $1, M$, 길이 $n, 2$인 차원 $2$의 일반화 등차수열이 $A$ 자신입니다. 정리의 상수는 이런 최선의 답보다 훨씬 큽니다.
:::

:::counterexample[차원을 1로 둘 수 없다]
"$A$를 담는 보통의 등차수열이 있고 그 길이가 $|A|$의 상수배 이하이며 상수는 $K$만으로 정해진다"는 말은 거짓입니다. 위의 예에서 $n = 2$, $A = \{0, 1, M, M + 1\}$이라 합시다. $|A + A| = 9 \le 3|A|$입니다. $0$과 $1$을 품는 등차수열의 공차는 $1$이거나 $-1$이므로, $A$를 담는 등차수열의 길이는 $M + 2$ 이상입니다. $M$은 얼마든지 크게 할 수 있지만 $K = 3$과 $|A| = 4$는 그대로입니다.
:::

## 확인 질문

:::check[$|A| = 1$이면 정리의 결론을 직접 확인할 수 있나요?]
$A = \{a\}$이면 $|A + A| = 1$이므로 $K = 1$로 둘 수 있습니다. 시작점이 $a$이고 차원이 $0$인 일반화 등차수열 $\{a\}$에 길이 $1$을 $d(1)$개 덧붙이면 차원이 $d(1)$이고 길이의 곱이 $1$이므로 결론이 성립합니다. 차원이 "$d(K)$ 이하"라고 하지 않고 "$d(K)$"라고 적을 수 있는 것도 이렇게 차원을 늘릴 수 있기 때문입니다.
:::

:::check[$N$을 소수로 잡은 까닭은 무엇인가요?]
모형 보조정리와 보고류보프의 보조정리에는 필요 없습니다. 보어 집합 속에서 등차수열을 찾을 때, 진동수 $\gamma$가 $N$의 배수가 아니면 $\gamma x$가 $N$의 배수인 것이 $x$가 $N$의 배수일 때뿐이라는 것을 썼습니다. 이것이 격자의 여부피를 $\frac{1}{N}$로 정해 주었습니다.
:::
