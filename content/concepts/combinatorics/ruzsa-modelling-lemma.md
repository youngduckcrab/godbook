---
title: 루자의 모형 보조정리
title_en: Ruzsa's Modelling Lemma
aliases: [루자 모형 보조정리, 모형 보조정리, 좋은 모형, Ruzsa modelling lemma, Ruzsa's model lemma, good models, Freiman model]
kind: lemma
field: combinatorics
msc: ["11B30", "11B13", "11P70"]
level: undergrad
summary: 정수의 유한집합 A 에서 원소 s 개의 합의 차로 나오는 정수의 개수가 N 이하이면, A 의 s 분의 1 이상을 차지하는 부분집합이 법 N 의 정수의 부분집합과 프라이만 s-동형이다. 큰 소수를 법으로 하여 무작위로 늘인 뒤 나머지를 다시 법 N 으로 읽는다.
requires: [set, subset, function, finite-set, image-of-finite-set, counting-by-fibres, generalized-pigeonhole-principle, maximum-of-finite-set, power-of-a-real-number, prime-number, set-of-primes-is-infinite, euclids-lemma, divisibility, division-theorem, congruence-arithmetic, residues-modulo-n, coprime-to-modulus, floor-function, integers-modulo-n, group, finite-sums-in-a-ring, sumset, iterated-sumset, plunnecke-ruzsa-inequality, freiman-homomorphism]
proof: full
sources:
  - ref: green-ruzsa-freiman-theorem
    loc: "1. Introduction, 정수의 경우의 증명 개요 Step 1 (Finding a good model), p. 3; 6절, Proposition 6.2, pp. 12–13"
    checked: original
    note: "출처는 정수의 경우에 소수를 법으로 하는 순환군과 크기가 A 의 절반 이상인 부분집합 사이의 8-동형이 있다는 것을 개요로 적고, 본문에서는 일반 아벨군에 맞는 다른 방법으로 모형을 찾는다. 이 항목은 정수의 경우를 아무 s 와, 소수가 아니어도 되는 N 에 대하여 증명한다. 이 항목이 얻는 부분집합의 크기의 하한은 A 의 s 분의 1 이므로, s = 8 일 때 출처의 절반보다 약하다. Proposition 6.2 는 정수의 집합 전체에서 법 m 의 정수의 집합으로 가는 2-동형을 얻는 정리로, 2A − 2A 의 0 아닌 원소가 법의 배수가 되지 않도록 법을 고르며 법이 소수일 필요가 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$A$가 $\mathbb{Z}$의 공집합이 아닌 [[finite-set|유한]] 부분집합이고 $s$와 $N$이 자연수라 하자. $A^{+s,-s}$는 $A$의 원소 $s$개의 합에서 $A$의 원소 $s$개의 합을 뺀 정수 전체의 집합, 곧 [[iterated-sumset|여러 겹 덧셈집합]]의 것이고, $s$-동형은 [[freiman-homomorphism|프라이만 준동형]]의 것이다.

1. (모형) $N \ge |A^{+s,-s}|$이면, $|A'| \ge \frac{|A|}{s}$인 $A' \subseteq A$와, $A'$에서 $\mathbb{Z}_N$의 부분집합 위로의 프라이만 $s$-동형이 있다.
2. (덧셈집합이 작을 때) $K$가 실수이고 $|A + A| \le K|A|$이며 $N \ge K^{2s}|A|$이면 (1)의 결론이 성립한다.
:::

:::english
Let $A$ be a nonempty finite subset of $\mathbb{Z}$ and let $s$ and $N$ be positive integers. The set $A^{+s,-s}$ of all integers obtained by subtracting a sum of $s$ elements of $A$ from a sum of $s$ elements of $A$ is as in the entry on iterated sumsets, and $s$-isomorphisms are as in the entry on Freiman homomorphisms.

1. (Model) If $N \ge |A^{+s,-s}|$, then there are $A' \subseteq A$ with $|A'| \ge \frac{|A|}{s}$ and a Freiman $s$-isomorphism from $A'$ onto a subset of $\mathbb{Z}_N$.
2. (When the sumset is small) If $K$ is a real number with $|A + A| \le K|A|$ and $N \ge K^{2s}|A|$, then the conclusion of (1) holds.
:::

## 직관

정수의 집합은 원소가 몇 개 되지 않아도 아주 넓게 흩어져 있을 수 있습니다. $\{0, 1, 1000, 1001\}$은 원소가 네 개뿐이지만 그대로는 작은 순환군에 넣기 어렵습니다. 법 $25$로 읽으면 $1000$이 $0$과 겹쳐 버립니다. 그런데 덧셈의 구조만 보면 이 집합은 작은 정사각형과 같습니다. 그러니 구조를 지키면서 작은 순환군으로 옮길 수 있어야 합니다.

방법은 섞고 나서 접는 것입니다. 먼저 큰 소수 $q$를 법으로 하는 원에 $A$를 올리고 $\lambda$배로 늘여 섞습니다. $q$가 소수이면 $\lambda$배는 구조를 전혀 망가뜨리지 않습니다. 그런 다음 나머지를 다시 법 $N$으로 접습니다. 접을 때 망가지는 것은 어떤 $d \in A^{+s,-s}$의 상이 우연히 $N$의 배수가 될 때뿐입니다. $\lambda$를 고르게 뽑으면 $d$마다 그 확률은 $\frac{1}{N}$ 이하이고, $d$는 $N$개보다 적으므로 아무 문제도 없는 $\lambda$가 있습니다.

$A$ 전체가 아니라 일부만 옮기는 까닭은 법 $q$의 나머지를 정수로 읽는 데 있습니다. 나머지끼리 더하면 $q$를 넘어 자리올림이 생깁니다. 나머지가 비슷한 크기인 원소들만 남기면 $s$개를 더한 값의 차가 $q$보다 작아서 자리올림이 서로 상쇄됩니다. 원을 $s$개의 호로 나누었으므로 $A$의 $s$분의 1 이상이 남는 호가 있습니다.

## 증명

:::idea
큰 소수 $q$와 $1 \le \lambda \le q - 1$을 잡아 $a$를 $\lambda a$를 $q$로 나눈 나머지로 보내고, 그 나머지를 법 $N$으로 읽습니다. 나쁜 $\lambda$의 개수를 세어 좋은 $\lambda$가 있음을 보입니다.
:::

:::hint
$q$로 나누어떨어지지 않는 $d$를 정하면, $\lambda$가 $1$부터 $q - 1$까지 움직일 때 $\lambda d$를 $q$로 나눈 나머지는 $1$부터 $q - 1$까지를 한 번씩 지납니다. 그 가운데 $N$의 배수는 $\frac{q - 1}{N}$개 이하입니다.
:::

:::hint
나머지들을 $\bigl[\frac{jq}{s}, \frac{(j + 1)q}{s}\bigr)$ 꼴의 구간 $s$개로 나누세요. 한 구간에서 고른 $s$개의 합 두 개의 차는 절댓값이 $q$보다 작습니다.
:::

:::proof
**(1)** $D = A^{+s,-s}$라 하자. $D$는 유한집합이고 $0 \in D$이며, $d \in D$이면 $-d \in D$이다(여러 겹 덧셈집합의 (1), (5)의 (ii), (iii)). [[set-of-primes-is-infinite|소수는 무한히 많다]]의 (2)와 [[maximum-of-finite-set|유한집합의 최댓값]]의 (1)에 의해, 모든 $d \in D$에서 $|d| < q$인 소수 $q$가 있다. 정수 $x$를 $q$로 나눈 나머지를 이 증명에서 $\operatorname{r}(x)$로 쓴다. $0 \le \operatorname{r}(x) \le q - 1$이고 $\operatorname{r}(x) \equiv x \pmod q$이다.

(좋은 $\lambda$) $1 \le \lambda \le q - 1$인 정수 $\lambda$가 나쁘다는 것은 $0$이 아닌 어떤 $d \in D$에서 $N \mid \operatorname{r}(\lambda d)$라는 것으로 하자. $d \in D$이고 $d \ne 0$이라 하자. $0 < |d| < q$이므로 $q \nmid d$이다. $1 \le \lambda \le q - 1$이면 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $q \nmid \lambda d$이고, $1 \le \operatorname{r}(\lambda d) \le q - 1$이다. $\operatorname{r}(\lambda d) = \operatorname{r}(\lambda' d)$이면 $q \mid (\lambda - \lambda')d$이므로 $q \mid \lambda - \lambda'$이고, $|\lambda - \lambda'| < q$이므로 $\lambda = \lambda'$이다. 곧 $\lambda$에 $\operatorname{r}(\lambda d)$를 대응시키는 함수는 $\{1, \dots, q - 1\}$ 위에서 단사이다. $1$ 이상 $q - 1$ 이하인 $N$의 배수는 $\frac{q - 1}{N}$개 이하이므로, $N \mid \operatorname{r}(\lambda d)$인 $\lambda$는 $\frac{q - 1}{N}$개 이하이다. $0$이 아닌 $d \in D$는 $|D| - 1$개이므로 나쁜 $\lambda$의 개수는 $(|D| - 1) \cdot \frac{q - 1}{N}$ 이하이다. $|D| - 1 < |D| \le N$이고 $q - 1 \ge 1$이므로
$$
(|D| - 1) \cdot \frac{q - 1}{N} < q - 1
$$
이다. $1 \le \lambda \le q - 1$인 $\lambda$는 $q - 1$개이므로 나쁘지 않은 $\lambda$가 있다. 하나를 잡아 고정한다.

(부분집합) $a \in A$에 대하여 $p(a) = \bigl\lfloor \frac{s \operatorname{r}(\lambda a)}{q} \bigr\rfloor$로 두면 $0 \le \frac{s \operatorname{r}(\lambda a)}{q} < s$이므로 $p(a) \in \{0, 1, \dots, s - 1\}$이다. 함수 $p$의 섬유의 크기 가운데 가장 큰 것을 $c$라 하고 크기가 $c$인 섬유 $A' = p^{-1}(\{j\})$를 하나 잡는다. [[generalized-pigeonhole-principle|일반화된 비둘기집 원리]]의 (2)에 의해 $|A| \le c s$이므로 $|A'| = c \ge \frac{|A|}{s}$이다. $a \in A'$이면
$$
\frac{jq}{s} \le \operatorname{r}(\lambda a) < \frac{(j + 1)q}{s}
$$
이다.

($s$-동형) $\varphi : A' \to \mathbb{Z}_N$을 $\varphi(a) = [\operatorname{r}(\lambda a)]$로 정한다. $a_1, \dots, a_s$와 $a'_1, \dots, a'_s$가 $A'$의 원소의 열이라 하고
$$
\begin{aligned}
d &= \sum_{i=1}^{s} a_i - \sum_{i=1}^{s} a'_i, \\
m &= \sum_{i=1}^{s} \operatorname{r}(\lambda a_i) - \sum_{i=1}^{s} \operatorname{r}(\lambda a'_i)
\end{aligned}
$$
로 두자. $d \in D$이고 $m \equiv \lambda d \pmod q$이다. 두 합은 모두 $jq$ 이상이고 $(j + 1)q$보다 작으므로 $|m| < q$이다. 또 $\varphi$의 값의 두 합이 같은 것은 정확히 $N \mid m$일 때이다. 그러므로 $d = 0$인 것이 정확히 $N \mid m$일 때임을 보이면 된다.

$d = 0$이면 $q \mid m$이고 $|m| < q$이므로 $m = 0$이다. 따라서 $N \mid m$이다.

$d \ne 0$이면 $q \nmid \lambda d$이므로 $m \ne 0$이다. $m > 0$이면 $1 \le m \le q - 1$이고 $m \equiv \lambda d \pmod q$이므로 [[residues-modulo-n|법 n에 대한 나머지]]의 1에 의해 $m = \operatorname{r}(\lambda d)$이다. $\lambda$가 나쁘지 않으므로 $N \nmid m$이다. $m < 0$이면 $1 \le -m \le q - 1$이고 $-m \equiv \lambda(-d) \pmod q$이므로 $-m = \operatorname{r}(\lambda(-d))$이다. $-d \in D$이고 $-d \ne 0$이므로 $N \nmid -m$, 곧 $N \nmid m$이다.

따라서 $\varphi$는 $A'$에서 $\varphi(A') \subseteq \mathbb{Z}_N$ 위로의 $s$-동형이다.

**(2)** [[plunnecke-ruzsa-inequality|플뤼네케–루자 부등식]]의 (2)에 의해 $|A^{+s,-s}| \le K^{2s}|A| \le N$이므로 (1)을 쓸 수 있다.
:::

## 예시와 반례

:::example[흩어진 네 점을 법 25로 옮기기]
$A = \{0, 1, 1000, 1001\}$이고 $s = 2$라 합시다. $A^{+2,-2}$는 $x + 1000y$($|x|, |y| \le 2$) 꼴의 정수 전체이고 원소가 $25$개입니다. $N = 25$로 두고, $2002$보다 큰 소수 $q = 2003$과 $\lambda = 9$를 씁니다. $9a$를 $2003$으로 나눈 나머지는 차례로 $0, 9, 988, 997$이고 모두 $\frac{2003}{2}$보다 작으므로 $A' = A$입니다. 이것을 법 $25$로 읽으면 $[0], [9], [13], [22]$입니다. $0 + 1001 = 1 + 1000$에 $[0] + [22] = [9] + [13]$이 대응하고, 두 원소의 합 아홉 가지는 $[0], [9], [18], [13], [22], [6], [1], [10], [19]$로 모두 다릅니다. 그래서 $2$-동형입니다.
:::

:::counterexample[그냥 법 N으로 읽으면 안 될 수 있다]
같은 $A = \{0, 1, 1000, 1001\}$, $s = 2$, $N = 25$에서 $a$를 $[a]$로 보내면 $[1000] = [0]$, $[1001] = [1]$이므로 단사도 아닙니다. (1)의 가정 $N \ge |A^{+s,-s}|$은 알맞은 함수가 있다는 것을 보장할 뿐이고, 법 $N$으로 읽는 함수가 $s$-동형이라는 것을 보장하지 않습니다. $\lambda$배로 섞는 단계가 필요한 까닭입니다.
:::

## 확인 질문

:::check[$|A| = 1$이거나 $s = 1$이면 (1)은 무엇을 말하나요?]
$|A| = 1$이면 $A^{+s,-s} = \{0\}$이므로 $N = 1$이어도 되고, 한 점을 한 점으로 보내는 함수가 $s$-동형입니다. $s = 1$이면 $A' = A$이고, $N \ge |A + (-A)|$일 때 $A$에서 $\mathbb{Z}_N$으로 가는 단사가 있다는 말입니다. $|A| \le |A + (-A)|$이므로 이것은 직접 알 수 있습니다.
:::

:::check[$q$가 소수라는 것은 어디에 쓰였나요?]
$q \nmid d$이고 $1 \le \lambda \le q - 1$이면 $q \nmid \lambda d$라는 것과, $\lambda$마다 나머지 $\operatorname{r}(\lambda d)$가 다르다는 것에 쓰였습니다. $q$가 합성수이면 $\lambda$배가 $0$이 아닌 $d$를 $0$으로 보낼 수 있습니다. $N$이 소수일 필요는 없습니다.
:::
